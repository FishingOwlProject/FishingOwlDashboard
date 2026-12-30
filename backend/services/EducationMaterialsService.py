from fastapi import Depends, HTTPException
from sqlalchemy import or_, select
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession
from pathlib import Path

import logging
from sqlalchemy import delete
from starlette.concurrency import run_in_threadpool
from enums.education import EducationLevel, EducationMaterialType
from enums import Language
from utils import get_current_time
from db import get_db

from sqlalchemy import func
from schemas.education_quiz import EducationQuizInput

from models import (
    EducationMaterial,
    EducationMaterialLevel,
    EducationMaterialTranslation,
    EducationQuiz,
    EducationQuizQuestion,
    EducationQuizQuestionTranslation,
    EducationQuizOption,
    EducationQuizOptionTranslation,
    FavoriteEducationMaterial,
    User,
)

MATERIALS_ROOT = Path(__file__).resolve().parents[2] / "materials"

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


def find_translation(translations, language: Language):
    language_value = getattr(language, "value", language)

    return next(
        (
            translation
            for translation in translations
            if translation.language == language_value
        ),
        None,
    )


def get_file_name(path: str | None) -> str | None:
    if path is None:
        return path
    
    last_slash_index = path.rfind('/')
    first_index_without_slash = last_slash_index + 1
    file_name_with_extension = path[first_index_without_slash : ]
    
    file_name = file_name_with_extension.split('.')[0]

    return file_name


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
    is_favorite: bool = False, 
    include_quiz: bool = False
):
    translation = find_translation(material.translations, language)
    if not translation:
        return None


    result = {
        "id": material.id,
        "type": material.material_type,
        "is_published": material.is_published,
        "created_at": (
            material.created_at.isoformat()
            if material.created_at
            else None
        ),
        "title": translation.title,
        "description": translation.description,
        "image_url": material.image_url,
        "file_name": get_file_name(material.file_url),
        "file_url": material.file_url,
        "duration_minutes": material.duration_minutes,
        "levels": [item.level for item in material.levels],
        "is_favorite": is_favorite,
    }

    if include_quiz:
        result["content"] = translation.content
        result["quiz"] = serialize_quiz(material.quiz, language)

    return result


async def get_favorite_ids(
    db: AsyncSession,
    user_id: int | None,
    material_ids: list[int],
):
    if not user_id or not material_ids:
        return set()

    result = await db.scalars(
        select(FavoriteEducationMaterial).where(
            FavoriteEducationMaterial.user_id == user_id,
            FavoriteEducationMaterial.material_id.in_(material_ids),
        )
    )

    return {
        favorite.material_id
        for favorite in result.all()
    }


async def get_material_or_404(  
    db: AsyncSession, 
    material_id: int
):
    stmt = (
      select(EducationMaterial)
      .options(*get_material_options())
      .where(
        EducationMaterial.id == material_id,
        EducationMaterial.is_published.is_(True),
      )
    )

    material = await db.scalar(stmt)

    if not material:
        raise HTTPException(status_code=404, detail="Education material not found")
    
    return material


async def get_education_materials(
  language: Language,
  material_type: EducationMaterialType,
  current_user: User | None,
  query: str | None,
  level: EducationLevel | None = EducationLevel.ALL,
  db: AsyncSession = Depends(get_db),
):
    materials_query = (
        select(EducationMaterial)
        .join(EducationMaterialTranslation)
        .options(
            selectinload(EducationMaterial.translations),
            selectinload(EducationMaterial.levels),
        )
        .where(
            EducationMaterial.is_published.is_(True),
            EducationMaterialTranslation.language == language.value,
        )
    )

    if material_type != EducationMaterialType.ALL:
        materials_query = materials_query.where(
            func.lower(EducationMaterial.material_type)
            == func.lower(material_type.value)
        )

    if level and level != EducationLevel.ALL:
        materials_query = (
            materials_query
            .join(EducationMaterialLevel)
            .where(
                EducationMaterialLevel.level == level.value
            )
        )

    if query:
        phrase = f"%{query.strip()}%"

        materials_query = materials_query.where(
            or_(
                EducationMaterialTranslation.title.ilike(phrase),
                EducationMaterialTranslation.description.ilike(phrase),
                EducationMaterialTranslation.content.ilike(phrase),
            )
        )

    result = await db.scalars(materials_query)

    materials = result.unique().all()

    favorite_ids = await get_favorite_ids(
        db,
        current_user.id if current_user else None,
        [material.id for material in materials],
    )

    return [
        serialize_material(
            material,
            language,
            material.id in favorite_ids,
        )
        for material in materials
    ]


async def get_favorite_education_materials(
    language: Language,
    current_user: User,
    db: AsyncSession,
):
    language_value = getattr(language, "value", language)

    stmt = (
        select(EducationMaterial)
        .join(
            FavoriteEducationMaterial,
            FavoriteEducationMaterial.material_id == EducationMaterial.id,
        )
        .join(
            EducationMaterialTranslation,
            EducationMaterialTranslation.material_id == EducationMaterial.id,
        )
        .where(
            FavoriteEducationMaterial.user_id == current_user.id,
            EducationMaterial.is_published.is_(True),
            EducationMaterialTranslation.language == language_value,
        )
        .options(*get_material_options())
        .order_by(FavoriteEducationMaterial.created_at.desc())
    )

    result = await db.scalars(stmt)
    materials = result.unique().all()

    return [
        serialize_material(
            material,
            language,
            is_favorite=True,
        )
        for material in materials
    ]


async def get_education_material(
  material_id: int,
  language: Language,
  current_user: User | None,
  db: AsyncSession
):
  material = await get_material_or_404(db, material_id)
  favorite_ids = await get_favorite_ids(db, current_user.id if current_user else None, [material.id])
  
  return serialize_material(
      material,
      language,
      material.id in favorite_ids,
      include_quiz=True,
    )


async def add_favorite_education_material(
    material_id: int,
    current_user: User,
    db: AsyncSession,
):
    material_exists = await db.scalar(
        select(EducationMaterial.id).where(
            EducationMaterial.id == material_id,
            EducationMaterial.is_published.is_(True),
        )
    )

    if material_exists is None:
        raise HTTPException(
            status_code=404,
            detail="Education material not found",
        )

    existing_favorite = await db.scalar(
        select(FavoriteEducationMaterial).where(
            FavoriteEducationMaterial.user_id == current_user.id,
            FavoriteEducationMaterial.material_id == material_id,
        )
    )

    if existing_favorite is None:
        db.add(
            FavoriteEducationMaterial(
                user_id=current_user.id,
                material_id=material_id,
                created_at=get_current_time(),
            )
        )

        await db.commit()

    return {
        "material_id": material_id,
        "is_favorite": True,
    }
    

async def remove_favorite_education_material(
    material_id: int,
    current_user: User,
    db: AsyncSession,
):
    favorite = await db.scalar(
        select(FavoriteEducationMaterial).where(
            FavoriteEducationMaterial.user_id == current_user.id,
            FavoriteEducationMaterial.material_id == material_id,
        )
    )

    if favorite is not None:
        await db.delete(favorite)
        await db.commit()

    return {
        "material_id": material_id,
        "is_favorite": False,
    }


async def get_material(
    filename: str,
    db: AsyncSession,
):
    result = await db.execute(
        select(EducationMaterial.file_url)
        .where(EducationMaterial.file_url.ilike(f"%{filename}%"))
    )

    material = result.scalar_one_or_none()

    if material is None:
        return None

    relative_path = material.lstrip("/")

    file_path = MATERIALS_ROOT.parent / relative_path

    return file_path.resolve()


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

        urls = {deleted.file_url, deleted.image_url} - {None}
        paths_to_remove = []

        for url in urls:
            if not url.startswith("/materials/"):
                continue

            path = (MATERIALS_ROOT.parent / url.lstrip("/")).resolve()
            if not path.is_relative_to(MATERIALS_ROOT.resolve()):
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

async def get_admin_materials(
    language: Language,
    db: AsyncSession,
):
    result = await db.scalars(
        select(EducationMaterial)
        .join(EducationMaterialTranslation)
        .options(
            selectinload(EducationMaterial.translations),
            selectinload(EducationMaterial.levels),
        )
        .where(
            EducationMaterial.material_type.in_(
                ["pdf", "video"]
            ),
            EducationMaterialTranslation.language == language.value,
        )
        .order_by(EducationMaterial.id.desc())
    )

    materials = result.unique().all()

    return [
        serialize_material(
            material=material,
            language=language,
        )
        for material in materials
    ]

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
            EducationMaterial.material_type.in_(
                ["pdf", "video"]
            ),
        )
    )

    if material is None:
        raise HTTPException(
            status_code=404,
            detail="Nie znaleziono materiału.",
        )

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
):
    result = await db.scalars(
        select(EducationMaterial)
        .join(EducationMaterialTranslation)
        .options(
            selectinload(EducationMaterial.translations),
            selectinload(EducationMaterial.levels),
            selectinload(EducationMaterial.quiz),
        )
        .where(
            EducationMaterial.material_type == "quiz",
            EducationMaterialTranslation.language == language.value,
        )
        .order_by(EducationMaterial.id.desc())
    )

    materials = result.unique().all()

    return [
        serialize_material(
            material=material,
            language=language,
        )
        for material in materials
    ]

async def update_material_publication_status(
    material_id: int,
    is_published: bool,
    db: AsyncSession,
):
    material = await db.scalar(
        select(EducationMaterial)
        .where(
            EducationMaterial.id == material_id,
            EducationMaterial.material_type.in_(
                ["pdf", "video", "quiz"]
            ),
        )
        .with_for_update()
    )

    if material is None:
        raise HTTPException(
            status_code=404,
            detail="Nie znaleziono materiału.",
        )

    material.is_published = is_published
    material.modified_at = get_current_time()

    await db.commit()

    return {
        "id": material_id,
        "is_published": is_published,
    }



def validate_education_quiz_data(data: EducationQuizInput):
   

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

        await db.flush()

        await db.execute(
            delete(EducationMaterialLevel).where(
                EducationMaterialLevel.material_id == material_id
            )
        )

        material.levels = [
            EducationMaterialLevel(
                level=level,
                created_at=updated_at,
            )
            for level in data.levels
        ]

        await db.flush()


        material.quiz.passing_score = data.passing_score

        for existing_question in list(material.quiz.questions):
            await db.delete(existing_question)

        await db.flush()

        material.quiz.questions = build_education_quiz_questions(
            data,
            updated_at,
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