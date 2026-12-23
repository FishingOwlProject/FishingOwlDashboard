from pathlib import Path
from shutil import copyfileobj
from uuid import uuid4

from fastapi import HTTPException, UploadFile
from sqlalchemy.ext.asyncio import AsyncSession
from starlette.concurrency import run_in_threadpool

from sqlalchemy import or_, select
from sqlalchemy.orm import selectinload

from models import (
    EducationMaterial,
    EducationMaterialLevel,
    EducationMaterialTranslation,
)

from services.EducationMaterialsService import MATERIALS_ROOT
from utils import get_current_time


MIB = 1024 * 1024

FILE_TYPES = {
    ".pdf": ("pdf", "pdfs", 20 * MIB),
    ".mp4": ("video", "videos", 2048 * MIB),
}


def validate_file(file: UploadFile) -> tuple[str, str, str]:
    extension = Path(file.filename or "").suffix.lower()
    file_type = FILE_TYPES.get(extension)

    if file_type is None:
        raise HTTPException(
            status_code=415,
            detail="Dozwolone są wyłącznie pliki PDF i MP4.",
        )

    material_type, folder, max_size = file_type

    if not file.size:
        raise HTTPException(
            status_code=400,
            detail="Plik jest pusty.",
        )

    if file.size > max_size:
        raise HTTPException(
            status_code=413,
            detail=f"Limit dla tego pliku to {max_size // MIB} MB.",
        )

    return extension, material_type, folder


def save_file(
    upload: UploadFile,
    destination: Path,
    extension: str,
) -> None:
    upload.file.seek(0)
    header = upload.file.read(16)

    matches_format = {
        ".pdf": header.startswith(b"%PDF-"),
        ".mp4": (
            header[4:8] == b"ftyp"
            and header[8:12] in {
                b"isom",
                b"iso2",
                b"iso3",
                b"iso4",
                b"iso5",
                b"iso6",
                b"mp41",
                b"mp42",
                b"avc1",
                b"M4V ",
            }
        ),
    }

    if not matches_format.get(extension, False):
        raise HTTPException(
            status_code=415,
            detail="Zawartość pliku nie pasuje do rozszerzenia.",
        )

    upload.file.seek(0)
    destination.parent.mkdir(parents=True, exist_ok=True)

    with destination.open("xb") as output:
        try:
            copyfileobj(upload.file, output, length=MIB)
        except Exception:
            output.close()
            destination.unlink(missing_ok=True)
            raise


def validate_translations(
    title_pl: str,
    description_pl: str,
    title_en: str,
    description_en: str,
):
    translations = (
        ("pl", title_pl.strip(), description_pl.strip()),
        ("en", title_en.strip(), description_en.strip()),
    )

    if any(
        not title or not description
        for _, title, description in translations
    ):
        raise HTTPException(
            status_code=400,
            detail="Uzupełnij tytuły i opisy w obu językach.",
        )

    return translations


async def upload_material(
    file: UploadFile,
    title_pl: str,
    description_pl: str,
    title_en: str,
    description_en: str,
    level: str,
    db: AsyncSession,
) -> dict:
    extension, material_type, folder = validate_file(file)

    translations = validate_translations(
        title_pl,
        description_pl,
        title_en,
        description_en,
    )

    filename = f"{uuid4().hex}{extension}"
    destination = MATERIALS_ROOT / folder / filename
    file_url = f"/materials/{folder}/{filename}"

    now = get_current_time()

    material = EducationMaterial(
        material_type=material_type,
        file_url=file_url,
        is_published=False,
        created_at=now,
        translations=[
            EducationMaterialTranslation(
                language=language,
                title=title,
                description=description,
                content=description,
                created_at=now,
            )
            for language, title, description in translations
        ],
        levels=[
            EducationMaterialLevel(
                level=level,
                created_at=now,
            )
        ],
    )

    await run_in_threadpool(
        save_file,
        file,
        destination,
        extension,
    )

    try:
        async with db.begin():
            db.add(material)
            await db.flush()
            material_id = material.id

    except Exception:
        await run_in_threadpool(
            destination.unlink,
            missing_ok=True,
        )
        raise

    return {
        "id": material_id,
        "type": material_type,
        "file_url": file_url,
    }

async def update_material(
    material_id: int,
    title_pl: str,
    description_pl: str,
    title_en: str,
    description_en: str,
    level: str,
    db: AsyncSession,
    file: UploadFile | None = None,
) -> dict:
    translations = validate_translations(
        title_pl,
        description_pl,
        title_en,
        description_en,
    )

    new_destination = None
    old_path = None
    new_file_saved = False

    try:
        async with db.begin():
            result = await db.execute(
                select(EducationMaterial)
                .where(
                    EducationMaterial.id == material_id,
                    EducationMaterial.material_type.in_(
                        ["pdf", "video"]
                    ),
                )
                .options(
                    selectinload(EducationMaterial.translations),
                    selectinload(EducationMaterial.levels),
                )
                .with_for_update()
            )

            material = result.scalar_one_or_none()

            if material is None:
                raise HTTPException(
                    status_code=404,
                    detail="Nie znaleziono materiału.",
                )

            now = get_current_time()

            existing_translations = {
                translation.language: translation
                for translation in material.translations
            }

            for language, title, description in translations:
                translation = existing_translations.get(language)

                if translation is not None:
                    translation.title = title
                    translation.description = description
                    translation.content = description

                else:
                    material.translations.append(
                        EducationMaterialTranslation(
                            language=language,
                            title=title,
                            description=description,
                            content=description,
                            created_at=now,
                        )
                    )

            if material.levels:
                material.levels[0].level = level
                del material.levels[1:]
            else:
                material.levels.append(
                    EducationMaterialLevel(
                        level=level,
                        created_at=now,
                    )
                )

            if file is not None:
                extension, material_type, folder = validate_file(file)

                filename = f"{uuid4().hex}{extension}"

                new_destination = (
                    MATERIALS_ROOT / folder / filename
                )

                new_file_url = f"/materials/{folder}/{filename}"

                await run_in_threadpool(
                    save_file,
                    file,
                    new_destination,
                    extension,
                )

                new_file_saved = True

                old_url = material.file_url

                material.file_url = new_file_url
                material.material_type = material_type

                await db.flush()

                if old_url and old_url.startswith(
                    ("/materials/pdfs/", "/materials/videos/")
                ):
                    reference_id = await db.scalar(
                        select(EducationMaterial.id)
                        .where(
                            or_(
                                EducationMaterial.file_url == old_url,
                                EducationMaterial.image_url == old_url,
                            )
                        )
                        .limit(1)
                    )

                    candidate = (
                        MATERIALS_ROOT.parent / old_url.lstrip("/")
                    )

                    allowed_folders = {
                        (MATERIALS_ROOT / "pdfs").resolve(),
                        (MATERIALS_ROOT / "videos").resolve(),
                    }

                    if (
                        reference_id is None
                        and candidate.parent.resolve() in allowed_folders
                        and candidate.suffix.lower() in FILE_TYPES
                    ):
                        old_path = candidate

            await db.flush()

            response = {
                "id": material.id,
                "type": material.material_type,
                "file_url": material.file_url,
                "file_cleanup_failed": False,
            }

    except Exception:
        if new_file_saved and new_destination is not None:
            await run_in_threadpool(
                new_destination.unlink,
                missing_ok=True,
            )

        raise

    if old_path is not None:
        try:
            await run_in_threadpool(
                old_path.unlink,
                missing_ok=True,
            )
        except OSError:
            response["file_cleanup_failed"] = True

    return response
