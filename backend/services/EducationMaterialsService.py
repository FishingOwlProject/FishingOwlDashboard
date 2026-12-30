import logging
from pathlib import Path, PurePosixPath

from fastapi import HTTPException
from sqlalchemy import delete, func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from starlette.concurrency import run_in_threadpool

from enums import Language, PublicationStatus
from enums.education import EducationLevel, EducationMaterialType
from models import (
    EducationMaterial,
    EducationMaterialLevel,
    EducationMaterialTranslation,
    EducationQuiz,
    EducationQuizQuestion,
    EducationQuizQuestionTranslation,
    EducationQuizOption,
    EducationQuizOptionTranslation,
)
from schemas.education_quiz import EducationQuizInput
from utils import get_current_time

MATERIALS_ROOT = (Path(__file__).resolve().parents[2] / "materials").resolve()
FILE_TYPES = ("pdf", "video")


def value_of(item):
    """Return the raw value of an enum member, or the item itself."""
    return getattr(item, "value", item)


def type_is(*types: str):
    return func.lower(EducationMaterial.material_type).in_(types)


def require_single_language(language) -> str:
    code = value_of(language)
    if code not in ("pl", "en"):
        raise HTTPException(status_code=422, detail="Wybierz język: pl albo en.")
    return code


def material_not_found() -> HTTPException:
    return HTTPException(status_code=404, detail="Nie znaleziono materiału.")


def resolve_material_path(url: str | None) -> Path | None:
    """Map a /materials/... URL to a path that is guaranteed to be inside MATERIALS_ROOT."""
    if not url or not url.startswith("/materials/"):
        return None

    path = (MATERIALS_ROOT.parent / url.lstrip("/")).resolve()

    return path if path.is_relative_to(MATERIALS_ROOT) else None


def filter_by_publication(stmt, publication_status: PublicationStatus):
    if publication_status == PublicationStatus.ALL:
        return stmt

    is_published = publication_status == PublicationStatus.PUBLISHED

    return stmt.where(EducationMaterial.is_published.is_(is_published))


def get_material_options():
  return (
      selectinload(EducationMaterial.translations),
      
      selectinload(EducationMaterial.levels),
      selectinload(EducationMaterial.quiz)
      .selectinload(EducationQuiz.questions)
      .selectinload(EducationQuizQuestion.translations),
      
      selectinload(EducationMaterial.quiz)
      .selectinload(EducationQuiz.questions)
      .selectinload(EducationQuizQuestion.options)
      .selectinload(EducationQuizOption.translations),
  )


def find_translation(translations, language: Language | str):
    code = value_of(language)

    return next((item for item in translations if item.language == code), None)


def get_file_name(path: str | None) -> str | None:
    return PurePosixPath(path).stem if path else None


def serialize_quiz(quiz: EducationQuiz | None, language: str):
    if not quiz or not quiz.questions:
        return None

    questions = []
    for question in sorted(quiz.questions, key=lambda item: item.position):
        translation = find_translation(question.translations, language)
        if not translation:
            return None

        options = []
        for option in sorted(question.options, key=lambda item: item.position):
            option_translation = find_translation(option.translations, language)
            if not option_translation:
                return None
            options.append({
                "id": option.id,
                "content": option_translation.content,
                "is_correct": option.is_correct,
            })

        questions.append({
            "id": question.id,
            "content": translation.content,
            "options": options,
        })

    return {
        "id": quiz.id,
        "passing_score": quiz.passing_score,
        "questions": questions,
    }


def serialize_material(
    material: EducationMaterial, 
    language: Language,
    include_quiz: bool = False
):
    translation = find_translation(material.translations, language)
    if not translation:
        return None


    result = {
        "id": material.id,
        "type": material.material_type,
        "is_published": material.is_published,
        "created_at": material.created_at.isoformat() if material.created_at else None,
        "title": translation.title,
        "description": translation.description,
        "image_url": material.image_url,
        "file_name": get_file_name(material.file_url),
        "file_url": material.file_url,
        "duration_minutes": material.duration_minutes,
        "levels": [item.level for item in material.levels],
    }

    if include_quiz:
        result["content"] = translation.content
        result["quiz"] = serialize_quiz(material.quiz, language)

    return result


def serialize_materials(materials, language) -> list[dict]:
    serialized = (serialize_material(item, language) for item in materials)

    return [item for item in serialized if item is not None]


async def get_education_materials(
    language: Language,
    material_type: EducationMaterialType,
    query: str | None,
    level: EducationLevel | None,
    db: AsyncSession,
):
    code = require_single_language(language)

    stmt = (
        select(EducationMaterial)
        .join(EducationMaterialTranslation)
        .options(
            selectinload(EducationMaterial.translations),
            selectinload(EducationMaterial.levels),
        )
        .where(
            EducationMaterial.is_published.is_(True),
            EducationMaterialTranslation.language == code,
        )
        .order_by(EducationMaterial.id.desc())
    )

    if material_type != EducationMaterialType.ALL:
        stmt = stmt.where(type_is(value_of(material_type).lower()))

    if level and level != EducationLevel.ALL:
        stmt = stmt.where(
            EducationMaterial.levels.any(
                EducationMaterialLevel.level == value_of(level)
            )
        )

    if phrase := (query or "").strip():
        # autoescape: "%" and "_" typed by a user are searched for literally
        stmt = stmt.where(
            or_(
                EducationMaterialTranslation.title.icontains(phrase, autoescape=True),
                EducationMaterialTranslation.description.icontains(phrase, autoescape=True),
                EducationMaterialTranslation.content.icontains(phrase, autoescape=True),
            )
        )

    materials = (await db.scalars(stmt)).unique().all()

    return serialize_materials(materials, code)


async def get_education_material(
    material_id: int,
    language: Language,
    db: AsyncSession,
):
    code = require_single_language(language)
    material = await db.scalar(
        select(EducationMaterial)
        .options(*get_material_options())
        .where(
            EducationMaterial.id == material_id,
            EducationMaterial.is_published.is_(True),
        )
    )
    result = serialize_material(material, code, include_quiz=True) if material else None

    if result is None:
        raise material_not_found()

    return result


async def get_material(
    filename: str,
    db: AsyncSession,
    publication_status: PublicationStatus = PublicationStatus.PUBLISHED,
) -> Path | None:
    stmt = (
        select(EducationMaterial.file_url)
        .where(EducationMaterial.file_url.contains(filename, autoescape=True))
        .order_by(EducationMaterial.id.desc())
    )

    stmt = filter_by_publication(stmt, publication_status)

    for url in await db.scalars(stmt):
        if get_file_name(url) == filename:
            path = resolve_material_path(url)
            return path if path and path.is_file() else None

    return None


async def delete_material_file(material_id: int, db: AsyncSession) -> dict:
    async with db.begin():
        result = await db.execute(
            delete(EducationMaterial)
            .where(
                EducationMaterial.id == material_id,
            )
            .returning(EducationMaterial.file_url, EducationMaterial.image_url)
        )
        deleted = result.one_or_none()

        if deleted is None:
            raise HTTPException(
                status_code=404,
                detail="Nie znaleziono materiału.",
            )

        paths_to_remove = []

        for url in {deleted.file_url, deleted.image_url} - {None}:
            path = resolve_material_path(url)
            if path is None:
                continue

            reference_id = await db.scalar(
                select(EducationMaterial.id)
                .where(
                    or_(
                        EducationMaterial.file_url == url,
                        EducationMaterial.image_url == url,
                    )
                )
                .limit(1)
            )
            if reference_id is None:
                paths_to_remove.append(path)

    file_cleanup_failed = False

    for path in paths_to_remove:
        try:
            await run_in_threadpool(path.unlink, missing_ok=True)
        except OSError:
            logging.getLogger(__name__).exception(
                "Nie udało się usunąć pliku materiału %s", material_id
            )
            file_cleanup_failed = True

    return {"id": material_id, "file_cleanup_failed": file_cleanup_failed}

async def list_admin_materials(
    types: tuple[str, ...],
    language: Language,
    db: AsyncSession,
    publication_status: PublicationStatus,
):
    code = require_single_language(language)
    stmt = (
        select(EducationMaterial)
        .join(EducationMaterialTranslation)
        .options(
            selectinload(EducationMaterial.translations),
            selectinload(EducationMaterial.levels),
        )
        .where(type_is(*types), EducationMaterialTranslation.language == code)
        .order_by(EducationMaterial.id.desc())
    )
    result = await db.scalars(filter_by_publication(stmt, publication_status))

    return serialize_materials(result.unique().all(), code)


async def get_admin_materials(
    language: Language,
    db: AsyncSession,
    publication_status: PublicationStatus = PublicationStatus.ALL,
):
    return await list_admin_materials(FILE_TYPES, language, db, publication_status)


async def get_admin_material(
    material_id: int,
    language: Language,
    db: AsyncSession,
):
    material = await db.scalar(
        select(EducationMaterial)
        .options(
            selectinload(EducationMaterial.translations),
            selectinload(EducationMaterial.levels),
        )
        .where(
            EducationMaterial.id == material_id,
            type_is(*FILE_TYPES),
        )
    )

    if material is None:
        raise material_not_found()

    result = serialize_material(
        material=material,
        language=language,
    )

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Nie znaleziono tłumaczenia materiału.",
        )

    return result

async def get_admin_quizzes(
    language: Language,
    db: AsyncSession,
    publication_status: PublicationStatus = PublicationStatus.ALL,
):
    return await list_admin_materials(("quiz",), language, db, publication_status)


async def update_material_publication_status(
    material_id: int,
    is_published: bool,
    db: AsyncSession,
):
    async with db.begin():
        material = await db.scalar(
            select(EducationMaterial)
            .where(
                EducationMaterial.id == material_id,
                type_is(*FILE_TYPES, "quiz"),
            )
            .with_for_update()
        )

        if material is None:
            raise material_not_found()

        material.is_published = is_published
        material.modified_at = get_current_time()

    return {"id": material_id, "is_published": is_published}


def validate_education_quiz_data(data: EducationQuizInput):
    if EducationLevel.ALL.value in map(value_of, data.levels):
        raise HTTPException(
            status_code=422,
            detail="Wybierz konkretne poziomy trudności.",
        )

    if not data.questions or any(len(q.options) < 2 for q in data.questions):
        raise HTTPException(
            status_code=422,
            detail="Quiz musi mieć pytania, a każde pytanie co najmniej dwie odpowiedzi.",
        )

    if len(data.levels) != len(set(data.levels)):
        raise HTTPException(
            status_code=422,
            detail="Poziomy trudności nie mogą się powtarzać.",
        )


    required_texts = [
        data.title_pl,
        data.description_pl,
        data.title_en,
        data.description_en,
    ]

    for text in required_texts:
        if not text.strip():
            raise HTTPException(
                status_code=422,
                detail="Pola tekstowe nie mogą być puste.",
            )

    for question in data.questions:
        if not question.content_pl.strip() or not question.content_en.strip():
            raise HTTPException(
                status_code=422,
                detail="Treść pytania nie może być pusta.",
            )

        correct_options = sum(
            1 for option in question.options if option.is_correct
        )

        if correct_options != 1:
            raise HTTPException(
                status_code=422,
                detail="Każde pytanie musi mieć dokładnie jedną poprawną odpowiedź.",
            )

        for option in question.options:
            if not option.content_pl.strip() or not option.content_en.strip():
                raise HTTPException(
                    status_code=422,
                    detail="Treść odpowiedzi nie może być pusta.",
                )


def build_education_quiz_questions(data: EducationQuizInput, created_at):

    questions = []

    for question_position, question_data in enumerate(data.questions, start=1):

        options = []

        for option_position, option_data in enumerate(
            question_data.options,
            start=1,
        ):
            option = EducationQuizOption(
                position=option_position,
                is_correct=option_data.is_correct,
                created_at=created_at,
                translations=[
                    EducationQuizOptionTranslation(
                        language="pl",
                        content=option_data.content_pl.strip(),
                        created_at=created_at,
                    ),
                    EducationQuizOptionTranslation(
                        language="en",
                        content=option_data.content_en.strip(),
                        created_at=created_at,
                    ),
                ],
            )

            options.append(option)

        question = EducationQuizQuestion(
            position=question_position,
            created_at=created_at,
            translations=[
                EducationQuizQuestionTranslation(
                    language="pl",
                    content=question_data.content_pl.strip(),
                    created_at=created_at,
                ),
                EducationQuizQuestionTranslation(
                    language="en",
                    content=question_data.content_en.strip(),
                    created_at=created_at,
                ),
            ],
            options=options,
        )

        questions.append(question)

    return questions


async def create_education_quiz(
    data: EducationQuizInput,
    db: AsyncSession,
):

    validate_education_quiz_data(data)

    created_at = get_current_time()

    async with db.begin():

        material = EducationMaterial(
            material_type="quiz",
            image_url=None,
            file_url=None,
            duration_minutes=None,
            is_published=True,
            created_at=created_at,
            translations=[
                EducationMaterialTranslation(
                    language="pl",
                    title=data.title_pl.strip(),
                    description=data.description_pl.strip(),
                    content=data.description_pl.strip(),
                    created_at=created_at,
                ),
                EducationMaterialTranslation(
                    language="en",
                    title=data.title_en.strip(),
                    description=data.description_en.strip(),
                    content=data.description_en.strip(),
                    created_at=created_at,
                ),
            ],
            levels=[
                EducationMaterialLevel(
                    level=level,
                    created_at=created_at,
                )
                for level in data.levels
            ],
        )

        quiz = EducationQuiz(
            passing_score=data.passing_score,
            created_at=created_at,
            questions=build_education_quiz_questions(
                data,
                created_at,
            ),
        )

        material.quiz = quiz

        db.add(material)

        await db.flush()

        response = serialize_material(
            material,
            "pl",
            include_quiz=True,
        )

    return response


async def update_education_quiz(
    material_id: int,
    data: EducationQuizInput,
    db: AsyncSession,
):

    validate_education_quiz_data(data)

    updated_at = get_current_time()

    async with db.begin():

        stmt = (
            select(EducationMaterial)
            .options(*get_material_options())
            .where(
                EducationMaterial.id == material_id,
                EducationMaterial.material_type == "quiz",
            )
            .with_for_update()
        )

        material = await db.scalar(stmt)

        if material is None or material.quiz is None:
            raise HTTPException(
                status_code=404,
                detail="Nie znaleziono quizu.",
            )

        translations_data = {
            "pl": {
                "title": data.title_pl.strip(),
                "description": data.description_pl.strip(),
            },
            "en": {
                "title": data.title_en.strip(),
                "description": data.description_en.strip(),
            },
        }

        for language, translation_data in translations_data.items():

            translation = find_translation(
                material.translations,
                language,
            )

            if translation is None:
                translation = EducationMaterialTranslation(
                    language=language,
                    title=translation_data["title"],
                    description=translation_data["description"],
                    content=translation_data["description"],
                    created_at=updated_at,
                )

                material.translations.append(translation)

            else:
                translation.title = translation_data["title"]
                translation.description = translation_data["description"]
                translation.content = translation_data["description"]

        # Change only the levels that differ, so the loaded list stays correct
        wanted = {value_of(level): level for level in data.levels}

        for item in list(material.levels):
            if wanted.pop(value_of(item.level), None) is None:
                material.levels.remove(item)
                await db.delete(item)

        material.levels.extend(
            EducationMaterialLevel(level=level, created_at=updated_at)
            for level in wanted.values()
        )

        material.quiz.passing_score = data.passing_score
        material.modified_at = updated_at

        # Delete the old questions first, so their positions are free again
        old_questions = list(material.quiz.questions)
        material.quiz.questions.clear()

        for question in old_questions:
            await db.delete(question)

        await db.flush()

        material.quiz.questions.extend(
            build_education_quiz_questions(data, updated_at)
        )

        await db.flush()

        response = serialize_material(
            material,
            "pl",
            include_quiz=True,
        )

    return response

async def get_admin_quiz(
    material_id: int,
    db: AsyncSession,
):
    material = await db.scalar(
        select(EducationMaterial)
        .options(*get_material_options())
        .where(
            EducationMaterial.id == material_id,
            EducationMaterial.material_type == "quiz",
        )
    )

    if material is None or material.quiz is None:
        raise HTTPException(
            status_code=404,
            detail="Nie znaleziono quizu.",
        )

    translation_pl = find_translation(
        material.translations,
        "pl",
    )

    translation_en = find_translation(
        material.translations,
        "en",
    )

    if translation_pl is None or translation_en is None:
        raise HTTPException(
            status_code=404,
            detail="Nie znaleziono tłumaczeń quizu.",
        )

    questions = []

    for question in sorted(
        material.quiz.questions,
        key=lambda item: item.position,
    ):
        question_pl = find_translation(
            question.translations,
            "pl",
        )

        question_en = find_translation(
            question.translations,
            "en",
        )

        if question_pl is None or question_en is None:
            raise HTTPException(
                status_code=404,
                detail="Nie znaleziono tłumaczenia pytania.",
            )

        options = []

        for option in sorted(
            question.options,
            key=lambda item: item.position,
        ):
            option_pl = find_translation(
                option.translations,
                "pl",
            )

            option_en = find_translation(
                option.translations,
                "en",
            )

            if option_pl is None or option_en is None:
                raise HTTPException(
                    status_code=404,
                    detail="Nie znaleziono tłumaczenia odpowiedzi.",
                )

            options.append({
                "id": option.id,
                "content_pl": option_pl.content,
                "content_en": option_en.content,
                "is_correct": option.is_correct,
            })

        questions.append({
            "id": question.id,
            "content_pl": question_pl.content,
            "content_en": question_en.content,
            "options": options,
        })

    return {
        "id": material.id,
        "title_pl": translation_pl.title,
        "description_pl": translation_pl.description,
        "title_en": translation_en.title,
        "description_en": translation_en.description,
        "levels": [
            item.level for item in material.levels
        ],
        "passing_score": material.quiz.passing_score,
        "questions": questions,
    }
