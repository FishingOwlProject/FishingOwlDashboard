from pathlib import Path
import uuid

import asyncio

import aiofiles
from fastapi import HTTPException, UploadFile, status
from fastapi.concurrency import run_in_threadpool

from models.fish import Fish, FishTranslation
from schemas.fish import FishCreateRequest, FishResponse, FishTranslationCreateRequest, FishUpdateRequest
from enums import ExclusiveLanguage, Language, PublicationStatus
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import and_, func, select, update, delete
from utils import get_current_time

from PIL import Image, UnidentifiedImageError

from utils import get_current_time

UPLOAD_DIR = Path(__file__).resolve().parents[2] / "materials" / "fish"
UPLOAD_DIR.mkdir(exist_ok=True)

MAX_IMAGE_SIZE_MB = 8
MAX_IMAGE_SIZE = MAX_IMAGE_SIZE_MB * 1024 * 1024

ALLOWED_IMAGE_FORMATS = {
    "JPEG": ".jpg",
    "PNG": ".png",
    "WEBP": ".webp",
}


def validate_image_format(file_path: Path) -> str:
    try:
        with Image.open(file_path) as img:
            img.verify()

            if img.format not in ALLOWED_IMAGE_FORMATS:
                raise ValueError("Unsupported image format")

            return ALLOWED_IMAGE_FORMATS[img.format]

    except (UnidentifiedImageError, OSError, Image.DecompressionBombError):
        raise ValueError("Invalid image file")


async def remove_old_image(image: str):
    image_name = image.split('/fish/')[1]
    print(image_name)
    image_path = Path(UPLOAD_DIR / image_name)

    if image_path.exists():
        await asyncio.to_thread(image_path.unlink)


async def handle_image(image: UploadFile) -> str:
    filename = str(uuid.uuid4())
    temp_path = UPLOAD_DIR / f"{filename}.upload"

    # Early size check (if available)
    if image.size is not None and image.size > MAX_IMAGE_SIZE:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="Image size cannot exceed 5 MB."
        )

    total_size = 0

    try:
        async with aiofiles.open(temp_path, "wb") as buffer:
            while chunk := await image.read(1024 * 1024):
                total_size += len(chunk)

                if total_size > MAX_IMAGE_SIZE:
                    raise HTTPException(
                        status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                        detail="Image size cannot exceed 5 MB."
                    )

                await buffer.write(chunk)

        try:
            extension = await run_in_threadpool(
                validate_image_format,
                temp_path
            )

        except ValueError:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid or unsupported image format."
            )

        final_path = UPLOAD_DIR / f"{filename}{extension}"
        temp_path.rename(final_path)

        return str(f"/fish/{filename}{extension}")

    except Exception:
        await asyncio.to_thread(temp_path.unlink(missing_ok=True))
        raise

    finally:
        await image.close()


def transform_fish_to_response(
    fish: Fish,
    translation: FishTranslation,
):
    return FishResponse(
        id=fish.id,
        min_protection_length=fish.min_protection_length,
        max_protection_length=fish.max_protection_length,
        name=translation.name,
        description=translation.description,
        appearance=translation.appearance,
        feeding_places=translation.feeding_places,
        preferences=translation.preferences,
        handling=translation.handling,
        is_published=translation.is_published,
        language=translation.language,
        image=fish.image
    )


async def raise_error_if_fish_translation_exists(
    name: str,
    language: ExclusiveLanguage,
    db: AsyncSession,
) -> None:
    stmt = (
        select(FishTranslation)
        .where(
            and_(
                func.lower(FishTranslation.name) == func.lower(name),
                func.lower(FishTranslation.language) == func.lower(language)
            )
        )
    )

    fish_exists = await db.scalar(stmt)

    if fish_exists:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Name error, Fish with name {name} already exists"
        )


def base_fish_select_statement():
    stmt = (
        select(Fish, FishTranslation)
        .join(
            FishTranslation,
            Fish.id == FishTranslation.fish_id
        )
    )

    return stmt


async def get_all_fish(
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
) -> list[FishResponse]:
    stmt = base_fish_select_statement()

    if language != Language.ALL:
        stmt = (
            stmt.where(
                FishTranslation.language == language.value
            )
        )

    if publication_status != PublicationStatus.ALL:
        stmt = (
            stmt.where(
                FishTranslation.is_published == (
                    publication_status == PublicationStatus.PUBLISHED
                )
            )
        )

    async with db.begin():
        result = await db.execute(stmt)
        rows = result.all()

    return [
        transform_fish_to_response(fish, translation)
        for fish, translation in rows
    ]


async def get_fish_by_id_and_language(
    id: int,
    language: ExclusiveLanguage,
    publication_status: PublicationStatus,
    db: AsyncSession
) -> FishResponse | None:
    stmt = base_fish_select_statement()
    
    stmt = (
        stmt
        .where(
            and_(
                Fish.id == id,
                FishTranslation.language == language
            )
        )
    )

    if publication_status != PublicationStatus.ALL:
        stmt = (
            stmt.where(
                FishTranslation.is_published == (
                    publication_status == PublicationStatus.PUBLISHED
                )
            )
        )

    async with db.begin():
        result = await db.execute(stmt)
        row = result.one_or_none()

    if row is None:
        return None

    fish, translation = row

    return transform_fish_to_response(fish, translation)


async def get_fish_by_query_language_and_publication(
    queryName: str,
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession
) -> list[FishResponse]:
    stmt = base_fish_select_statement()
    
    stmt = (
        stmt
        .filter(
            func.lower(FishTranslation.name)
            .ilike(f'{queryName}%')
        )
    )

    if language != Language.ALL:
        stmt = (
            stmt.where(
                FishTranslation.language == language.value
            )
        )
    
    if publication_status != PublicationStatus.ALL:
        stmt = stmt.filter(
            FishTranslation.is_published == (
                publication_status == PublicationStatus.PUBLISHED
            )
        )
    
    async with db.begin():
        result = await db.execute(stmt)
        rows = result.all()

    if len(rows) == 0:
        return []
            
    return [
        transform_fish_to_response(fish, translation)
        for fish, translation in rows
    ]


async def create_fish(
    fish: FishCreateRequest,
    image: UploadFile,
    db: AsyncSession,
) -> FishResponse:

    time = get_current_time()

    file_path = await handle_image(image)

    async with db.begin():

        await raise_error_if_fish_translation_exists(
            name=fish.name,
            language=fish.language,
            db=db,
        )

        new_fish = Fish(
            min_protection_length=fish.min_protection_length,
            max_protection_length=fish.max_protection_length,
            image=file_path,
            created_at=time,
            modified_at=time,
        )

        fish_translation = FishTranslation(
            name=fish.name,
            description=fish.description,
            appearance=fish.appearance,
            feeding_places=fish.feeding_places,
            preferences=fish.preferences,
            handling=fish.handling,
            language=fish.language.value,
            is_published=fish.is_published,
            created_at=time,
            modified_at=time,
        )

        new_fish.fish_translations.append(fish_translation)

        db.add(new_fish)

        await db.flush()

    return transform_fish_to_response(
        new_fish,
        fish_translation,
    )


async def create_fish_translation(
    fish_id: int,
    translation: FishTranslationCreateRequest,
    db: AsyncSession,
) -> FishResponse | None:

    time = get_current_time()

    async with db.begin():

        fish = await db.get(Fish, fish_id)

        if fish is None:
            return None

        stmt = (
            select(FishTranslation.id)
            .where(
                FishTranslation.fish_id == fish_id,
                FishTranslation.language == translation.language.value,
            )
        )

        translation_exists = await db.scalar(stmt)

        if translation_exists is not None:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=(
                    f"Translation exists error, "
                    f"Fish already has a "
                    f"{translation.language.value.upper()} translation"
                ),
            )

        new_translation = FishTranslation(
            fish_id=fish.id,
            name=translation.name,
            description=translation.description,
            appearance=translation.appearance,
            feeding_places=translation.feeding_places,
            preferences=translation.preferences,
            handling=translation.handling,
            language=translation.language.value,
            is_published=False,
            created_at=time,
            modified_at=time,
        )

        db.add(new_translation)
        await db.flush()

    return transform_fish_to_response(
        fish,
        new_translation,
    )


async def update_fish(
    id: int,
    fish_update: FishUpdateRequest,
    image: UploadFile | None,
    db: AsyncSession,
) -> FishResponse:

    now = get_current_time()

    file_path = await handle_image(image) if image else None

    async with db.begin():

        fish = await db.get(Fish, id)

        if fish is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Fish not found",
            )

        if file_path is not None:
            await remove_old_image(fish.image)

        if file_path is None:
            file_path = fish.image 
        
        await db.execute(
            update(Fish)
            .where(Fish.id == id)
            .values(
                min_protection_length=fish_update.min_protection_length,
                max_protection_length=fish_update.max_protection_length,
                image=file_path,
                modified_at=now,
            )
        )

        result = await db.execute(
            update(FishTranslation)
            .where(
                FishTranslation.fish_id == id,
                FishTranslation.language == fish_update.language.value,
            )
            .values(
                name=fish_update.name,
                description=fish_update.description,
                appearance=fish_update.appearance,
                feeding_places=fish_update.feeding_places,
                preferences=fish_update.preferences,
                handling=fish_update.handling,
                is_published=fish_update.is_published,
                modified_at=now,
            )
        )

        if result.rowcount == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Fish translation not found",
            )

    return await get_fish_by_id_and_language(
        id,
        fish_update.language,
        PublicationStatus.ALL,
        db,
    )


async def toggle_fish_publication(
    id: int,
    language: ExclusiveLanguage,
    db: AsyncSession
):
    now = get_current_time()
    
    async with db.begin():
        stmt = (
            update(FishTranslation)
            .where(
                and_(
                    FishTranslation.fish_id == id,
                    FishTranslation.language == language
                )
            )
            .values(
                is_published=~FishTranslation.is_published,
                modified_at=now
            )
        )
        
        await db.execute(stmt)


async def delete_fish(
    id: int,
    db: AsyncSession
):
    async with db.begin():
        await db.execute(
            delete(FishTranslation)
            .where(FishTranslation.fish_id == id)
        )

        await db.execute(
            delete(Fish)
            .where(Fish.id == id)
        )
