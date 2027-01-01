import asyncio
import uuid
from pathlib import Path

import aiofiles
from fastapi import HTTPException, UploadFile, status
from fastapi.concurrency import run_in_threadpool
from PIL import Image, UnidentifiedImageError
from sqlalchemy import Select, delete, func, select, update
from sqlalchemy.ext.asyncio import AsyncSession

from enums import ExclusiveLanguage, Language, PublicationStatus
from models.fish import Fish, FishTranslation
from schemas.fish import (
    FishCreateRequest,
    FishResponse,
    FishTranslationCreateRequest,
    FishUpdateRequest,
)
from utils import get_current_time

UPLOAD_DIR = Path(__file__).resolve().parents[2] / "materials" / "fish"
IMAGE_URL_PREFIX = "/materials/fish"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

MAX_IMAGE_SIZE_MB = 8
MAX_IMAGE_SIZE = MAX_IMAGE_SIZE_MB * 1024 * 1024
CHUNK_SIZE = 1024 * 1024

ALLOWED_IMAGE_FORMATS = {"JPEG": ".jpg", "PNG": ".png", "WEBP": ".webp"}



def _validate_image_format(file_path: Path) -> str:
    try:
        with Image.open(file_path) as img:
            img.verify()
            image_format = img.format
    except (OSError, SyntaxError, UnidentifiedImageError, Image.DecompressionBombError) as error:
        raise ValueError("Invalid image file") from error

    if image_format not in ALLOWED_IMAGE_FORMATS:
        raise ValueError("Unsupported image format")

    return ALLOWED_IMAGE_FORMATS[image_format]


async def _remove_image(image: str | None) -> None:
    if not image:
        return
    await asyncio.to_thread((UPLOAD_DIR / Path(image).name).unlink, missing_ok=True)

async def _save_image(image: UploadFile) -> str:
    too_large = HTTPException(
        status_code=status.HTTP_413_CONTENT_TOO_LARGE,
        detail=f"Image size cannot exceed {MAX_IMAGE_SIZE_MB} MB.",
    )
    filename = str(uuid.uuid4())
    temp_path = UPLOAD_DIR / f"{filename}.upload"

    try:
        if image.size is not None and image.size > MAX_IMAGE_SIZE:
            raise too_large

        total_size = 0
        async with aiofiles.open(temp_path, "wb") as buffer:
            while chunk := await image.read(CHUNK_SIZE):
                total_size += len(chunk)
                if total_size > MAX_IMAGE_SIZE:
                    raise too_large
                await buffer.write(chunk)

        try:
            extension = await run_in_threadpool(_validate_image_format, temp_path)
        except ValueError as error:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid or unsupported image format.",
            ) from error

        temp_path.rename(UPLOAD_DIR / f"{filename}{extension}")
        return f"{IMAGE_URL_PREFIX}/{filename}{extension}"
    finally:
        await asyncio.to_thread(temp_path.unlink, missing_ok=True)
        await image.close()


def _to_response(fish: Fish, translation: FishTranslation) -> FishResponse:
    return FishResponse(
        id=fish.id,
        latin_name=fish.latin_name,
        is_invasive=fish.is_invasive,
        min_protection_length=fish.min_protection_length,
        max_protection_length=fish.max_protection_length,
        image=fish.image,
        language=translation.language,
        name=translation.name,
        family=translation.family,
        habitat_type=translation.habitat_type,
        description=translation.description,
        is_published=translation.is_published,
    )


def _fish_query(language: Language, publication_status: PublicationStatus) -> Select:
    stmt = select(Fish, FishTranslation).join(
        FishTranslation, Fish.id == FishTranslation.fish_id
    )

    if language != Language.ALL:
        stmt = stmt.where(FishTranslation.language == language.value)

    if publication_status != PublicationStatus.ALL:
        is_published = publication_status == PublicationStatus.PUBLISHED
        stmt = stmt.where(FishTranslation.is_published == is_published)

    return stmt


async def _fetch_list(stmt: Select, db: AsyncSession) -> list[FishResponse]:
    async with db.begin():
        rows = (await db.execute(stmt.order_by(FishTranslation.name))).all()
        return [_to_response(fish, translation) for fish, translation in rows]


def _conflict(detail: str) -> HTTPException:
    return HTTPException(status_code=status.HTTP_409_CONFLICT, detail=detail)


def _not_found(detail: str) -> HTTPException:
    return HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=detail)


async def _ensure_latin_name_is_free(
    latin_name: str, db: AsyncSession, exclude_id: int | None = None
) -> None:
    stmt = select(Fish.id).where(func.lower(Fish.latin_name) == latin_name.lower())
    if exclude_id is not None:
        stmt = stmt.where(Fish.id != exclude_id)

    if await db.scalar(stmt.limit(1)) is not None:
        raise _conflict(f"Fish with Latin name {latin_name} already exists")


async def _ensure_name_is_free(
    name: str, language: str, db: AsyncSession, exclude_fish_id: int | None = None
) -> None:
    stmt = select(FishTranslation.id).where(
        func.lower(FishTranslation.name) == name.lower(),
        FishTranslation.language == language,
    )
    if exclude_fish_id is not None:
        stmt = stmt.where(FishTranslation.fish_id != exclude_fish_id)

    if await db.scalar(stmt.limit(1)) is not None:
        raise _conflict(f"Fish with name {name} already exists")


async def get_all_fish(
    language: Language, publication_status: PublicationStatus, db: AsyncSession
) -> list[FishResponse]:
    return await _fetch_list(_fish_query(language, publication_status), db)


async def search_fish(
    query: str,
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
) -> list[FishResponse]:
    stmt = _fish_query(language, publication_status).where(
        FishTranslation.name.istartswith(query, autoescape=True)
    )
    return await _fetch_list(stmt, db)


async def get_fish_by_id_and_language(
    fish_id: int,
    language: ExclusiveLanguage,
    publication_status: PublicationStatus,
    db: AsyncSession,
) -> FishResponse | None:
    stmt = _fish_query(Language.ALL, publication_status).where(
        Fish.id == fish_id, FishTranslation.language == language.value
    )
    items = await _fetch_list(stmt, db)
    return items[0] if items else None


async def create_fish(
    data: FishCreateRequest, image: UploadFile, db: AsyncSession
) -> FishResponse:
    image_path = await _save_image(image)
    now = get_current_time()

    try:
        async with db.begin():
            await _ensure_latin_name_is_free(data.latin_name, db)
            await _ensure_name_is_free(data.name, data.language.value, db)

            translation = FishTranslation(
                language=data.language.value,
                name=data.name,
                family=data.family,
                habitat_type=data.habitat_type,
                description=data.description,
                is_published=data.is_published,
                created_at=now,
                modified_at=now,
            )
            fish = Fish(
                latin_name=data.latin_name,
                is_invasive=data.is_invasive,
                min_protection_length=data.min_protection_length,
                max_protection_length=data.max_protection_length,
                image=image_path,
                created_at=now,
                modified_at=now,
                fish_translations=[translation],
            )
            db.add(fish)
            await db.flush()
            response = _to_response(fish, translation)
    except Exception:
        await _remove_image(image_path)
        raise

    return response


async def create_fish_translation(
    fish_id: int, data: FishTranslationCreateRequest, db: AsyncSession
) -> FishResponse:
    language = data.language.value
    now = get_current_time()

    async with db.begin():
        fish = await db.get(Fish, fish_id)
        if fish is None:
            raise _not_found("Fish not found")

        existing = await db.scalar(
            select(FishTranslation.id).where(
                FishTranslation.fish_id == fish_id,
                FishTranslation.language == language,
            )
        )
        if existing is not None:
            raise _conflict(f"Fish already has a {language.upper()} translation")

        await _ensure_name_is_free(data.name, language, db)

        translation = FishTranslation(
            fish_id=fish_id,
            language=language,
            name=data.name,
            family=data.family,
            habitat_type=data.habitat_type,
            description=data.description,
            is_published=False,
            created_at=now,
            modified_at=now,
        )
        db.add(translation)
        await db.flush()
        return _to_response(fish, translation)


async def update_fish(
    fish_id: int,
    data: FishUpdateRequest,
    image: UploadFile | None,
    db: AsyncSession,
) -> FishResponse:
    new_image = await _save_image(image) if image else None
    now = get_current_time()

    try:
        async with db.begin():
            fish = await db.get(Fish, fish_id)
            if fish is None:
                raise _not_found("Fish not found")

            translation = await db.scalar(
                select(FishTranslation).where(
                    FishTranslation.fish_id == fish_id,
                    FishTranslation.language == data.language.value,
                )
            )
            if translation is None:
                raise _not_found("Fish translation not found")

            await _ensure_latin_name_is_free(data.latin_name, db, exclude_id=fish_id)
            await _ensure_name_is_free(
                data.name, data.language.value, db, exclude_fish_id=fish_id
            )

            old_image = fish.image
            fish.latin_name = data.latin_name
            fish.is_invasive = data.is_invasive
            fish.min_protection_length = data.min_protection_length
            fish.max_protection_length = data.max_protection_length
            fish.image = new_image or old_image
            fish.modified_at = now

            translation.name = data.name
            translation.family = data.family
            translation.habitat_type = data.habitat_type
            translation.description = data.description
            translation.is_published = data.is_published
            translation.modified_at = now

            await db.flush()
            response = _to_response(fish, translation)
    except Exception:
        await _remove_image(new_image)
        raise

    if new_image:
        await _remove_image(old_image)

    return response


async def toggle_fish_publication(
    fish_id: int, language: ExclusiveLanguage, db: AsyncSession
) -> None:
    async with db.begin():
        result = await db.execute(
            update(FishTranslation)
            .where(
                FishTranslation.fish_id == fish_id,
                FishTranslation.language == language.value,
            )
            .values(
                is_published=~FishTranslation.is_published,
                modified_at=get_current_time(),
            )
        )
        if result.rowcount == 0:
            raise _not_found("Fish translation not found")


async def delete_fish(fish_id: int, db: AsyncSession) -> None:
    """Note: rows in other tables that reference this fish still block the delete."""
    async with db.begin():
        fish = await db.get(Fish, fish_id)
        if fish is None:
            raise _not_found("Fish not found")

        image = fish.image
        await db.execute(delete(FishTranslation).where(FishTranslation.fish_id == fish_id))
        await db.execute(delete(Fish).where(Fish.id == fish_id))

    await _remove_image(image)
