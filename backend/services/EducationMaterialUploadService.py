from pathlib import Path
from shutil import copyfileobj
from uuid import uuid4

from fastapi import HTTPException, UploadFile
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import or_, select
from starlette.concurrency import run_in_threadpool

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
    ".mp4": ("video", "videos", 1000 * MIB),
    ".jpg": ("image", "images", 10 * MIB),
    ".jpeg": ("image", "images", 10 * MIB),
    ".png": ("image", "images", 10 * MIB),
    ".webp": ("image", "images", 10 * MIB),
}


def save_file(upload: UploadFile, destination: Path, extension: str) -> None:
    header = upload.file.read(16)
    matches_format = {
        ".pdf": header.startswith(b"%PDF-"),
        ".mp4": header[4:8] == b"ftyp",
        ".jpg": header.startswith(b"\xff\xd8\xff"),
        ".jpeg": header.startswith(b"\xff\xd8\xff"),
        ".png": header.startswith(b"\x89PNG\r\n\x1a\n"),
        ".webp": header.startswith(b"RIFF") and header[8:12] == b"WEBP",
    }

    if not matches_format[extension]:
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

def validate_thumbnail(thumbnail: UploadFile) -> str:
    extension = Path(thumbnail.filename or "").suffix.lower()
    file_type = FILE_TYPES.get(extension)

    if file_type is None or file_type[0] != "image":
        raise HTTPException(
            status_code=415,
            detail="Wybierz zdjęcie JPG, PNG lub WebP.",
        )

    if not thumbnail.size:
        raise HTTPException(status_code=400, detail="Miniatura jest pusta.")

    if thumbnail.size > file_type[2]:
        raise HTTPException(status_code=413, detail="Limit miniatury to 10 MB.")

    return extension


async def upload_material(
    file: UploadFile,
    title_pl: str,
    description_pl: str,
    title_en: str,
    description_en: str,
    level: str,
    db: AsyncSession,
    thumbnail: UploadFile | None = None,
) -> dict:
    extension = Path(file.filename or "").suffix.lower()
    file_type = FILE_TYPES.get(extension)

    if file_type is None:
        raise HTTPException(status_code=415, detail="Nieobsługiwany format pliku.")

    material_type, folder, max_size = file_type

    if not file.size:
        raise HTTPException(status_code=400, detail="Plik jest pusty.")

    if file.size > max_size:
        raise HTTPException(
            status_code=413,
            detail=f"Limit dla tego pliku to {max_size // MIB} MB.",
        )

    translations = (
        ("pl", title_pl.strip(), description_pl.strip()),
        ("en", title_en.strip(), description_en.strip()),
    )

    if any(not title or not description for _, title, description in translations):
        raise HTTPException(
            status_code=400,
            detail="Uzupełnij tytuły i opisy w obu językach.",
        )

    filename = f"{uuid4().hex}{extension}"
    destination = MATERIALS_ROOT / folder / filename
    file_url = f"/materials/{folder}/{filename}"
    now = get_current_time()
    image_url = file_url if material_type == "image" else None
    thumbnail_destination = None

    if thumbnail is not None:
        if material_type not in {"pdf", "video"}:
            raise HTTPException(
                status_code=400,
                detail="Osobną miniaturę można ustawić dla PDF-a lub wideo.",
            )

        thumbnail_extension = validate_thumbnail(thumbnail)
        thumbnail_filename = f"{uuid4().hex}{thumbnail_extension}"
        thumbnail_destination = MATERIALS_ROOT / "images" / thumbnail_filename
        image_url = f"/materials/images/{thumbnail_filename}"

    material = EducationMaterial(
        material_type=material_type,
        file_url=file_url,
        image_url=image_url,
        is_published=True,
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
        levels=[EducationMaterialLevel(level=level, created_at=now)],
    )

    saved_paths: list[Path] = []

    try:
        await run_in_threadpool(save_file, file, destination, extension)
        saved_paths.append(destination)

        if thumbnail is not None and thumbnail_destination is not None:
            await run_in_threadpool(
                save_file,
                thumbnail,
                thumbnail_destination,
                thumbnail_destination.suffix,
            )
            saved_paths.append(thumbnail_destination)

        async with db.begin():
            db.add(material)
            await db.flush()
            material_id = material.id
    except Exception:
        for path in saved_paths:
            await run_in_threadpool(path.unlink, missing_ok=True)
        raise

    return {"id": material_id, "type": material_type, "file_url": file_url}

async def update_material_thumbnail(
    material_id: int,
    thumbnail: UploadFile | None,
    db: AsyncSession,
) -> dict:
    new_path: Path | None = None
    old_path: Path | None = None

    try:
        async with db.begin():
            material = await db.scalar(
                select(EducationMaterial)
                .where(EducationMaterial.id == material_id)
                .with_for_update()
            )

            if material is None:
                raise HTTPException(status_code=404, detail="Nie znaleziono materiału.")

            if material.material_type not in {"pdf", "video"} or not material.file_url:
                raise HTTPException(
                    status_code=400,
                    detail="Miniaturę można ustawić dla PDF-a lub wideo.",
                )

            old_url = material.image_url
            new_url = None

            if thumbnail is not None:
                extension = validate_thumbnail(thumbnail)
                
                filename = f"{uuid4().hex}{extension}"
                destination = MATERIALS_ROOT / "images" / filename
                await run_in_threadpool(save_file, thumbnail, destination, extension)
                new_path = destination
                new_url = f"/materials/images/{filename}"

            material.image_url = new_url
            material.modified_at = get_current_time()
            await db.flush()

            if old_url and old_url.startswith("/materials/images/"):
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

                images_root = (MATERIALS_ROOT / "images").resolve()
                candidate = (MATERIALS_ROOT.parent / old_url.lstrip("/")).resolve()

                if reference_id is None and candidate.parent == images_root:
                    old_path = candidate

    except Exception:
        if new_path is not None:
            await run_in_threadpool(new_path.unlink, missing_ok=True)
        raise

    file_cleanup_failed = False

    if old_path is not None:
        try:
            await run_in_threadpool(old_path.unlink, missing_ok=True)
        except OSError:
            file_cleanup_failed = True

    return {
        "image_url": new_url,
        "file_cleanup_failed": file_cleanup_failed,
    }