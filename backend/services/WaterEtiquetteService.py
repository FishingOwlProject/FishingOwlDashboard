from fastapi import HTTPException, status
from sqlalchemy import select, delete
from sqlalchemy.ext.asyncio import AsyncSession

from models.waterEtiquette.WaterEtiquette import WaterEtiquette, WaterEtiquetteTranslation
from enums import Language, ExclusiveLanguage, PublicationStatus

from schemas.water_etiquette import (
    WaterEtiquetteResponse,
    WaterEtiquetteTranslationCreate,
    WaterEtiquetteUpdateRequest,
)
from utils import get_current_time


def transform_water_etiquette_to_response(
    translation: WaterEtiquetteTranslation,
) -> WaterEtiquetteResponse:
    return WaterEtiquetteResponse(
        id=translation.water_etiquette_id,
        title=translation.title,
        description=translation.description,
        language=translation.language,
        is_published=translation.is_published,
    )


def apply_publication_filter(
    statement,
    publication_status: PublicationStatus,
):
    if publication_status == PublicationStatus.PUBLISHED:
        return statement.where(
            WaterEtiquetteTranslation.is_published.is_(True)
        )

    if publication_status == PublicationStatus.UNPUBLISHED:
        return statement.where(
            WaterEtiquetteTranslation.is_published.is_(False)
        )

    return statement


async def list_translations(
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
) -> list[WaterEtiquetteResponse]:

    statement = select(WaterEtiquetteTranslation)

    if language != Language.ALL:
        statement = statement.where(
            WaterEtiquetteTranslation.language == language.value
        )

    statement = apply_publication_filter(
        statement,
        publication_status,
    )

    statement = statement.order_by(
        WaterEtiquetteTranslation.water_etiquette_id,
        WaterEtiquetteTranslation.language.desc(),
    )

    translations = (await db.scalars(statement)).all()

    return [
        transform_water_etiquette_to_response(translation)
        for translation in translations
    ]


async def find_translation(
    water_etiquette_id: int,
    language: ExclusiveLanguage,
    publication_status: PublicationStatus,
    db: AsyncSession,
) -> WaterEtiquetteResponse:

    statement = select(WaterEtiquetteTranslation).where(
        WaterEtiquetteTranslation.water_etiquette_id == water_etiquette_id,
        WaterEtiquetteTranslation.language == language.value,
    )

    statement = apply_publication_filter(
        statement,
        publication_status,
    )

    translation = await db.scalar(statement)

    if translation is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Water etiquette translation not found",
        )

    return transform_water_etiquette_to_response(translation)


# Public reads: published content only

async def get_all_water_etiquettes(
    language: Language,
    db: AsyncSession,
) -> list[WaterEtiquetteResponse]:
    return await list_translations(language, PublicationStatus.PUBLISHED, db)


async def get_water_etiquette_by_id_and_language(
    water_etiquette_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession,
) -> WaterEtiquetteResponse:
    return await find_translation(
        water_etiquette_id, language, PublicationStatus.PUBLISHED, db
    )


# Admin reads: the router requires a login for these

async def get_admin_water_etiquettes(
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
) -> list[WaterEtiquetteResponse]:
    return await list_translations(language, publication_status, db)


async def get_admin_water_etiquette(
    water_etiquette_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession,
) -> WaterEtiquetteResponse:
    return await find_translation(
        water_etiquette_id, language, PublicationStatus.ALL, db
    )


async def create_water_etiquette(
    water_etiquette: WaterEtiquetteTranslationCreate,
    db: AsyncSession,
) -> WaterEtiquetteResponse:

    now = get_current_time()

    async with db.begin():
        new_water_etiquette = WaterEtiquette(
            created_at=now,
            modified_at=None,
        )

        db.add(new_water_etiquette)
        await db.flush()

        translation = WaterEtiquetteTranslation(
            water_etiquette_id=new_water_etiquette.id,
            title=water_etiquette.title,
            description=water_etiquette.description,
            language=water_etiquette.language.value,
            is_published=False,
            created_at=now,
            modified_at=None,
        )

        db.add(translation)
        await db.flush()

        result = transform_water_etiquette_to_response(translation)

    return result


async def create_water_etiquette_translation(
    water_etiquette_id: int,
    translation: WaterEtiquetteTranslationCreate,
    db: AsyncSession,
) -> WaterEtiquetteResponse:

    async with db.begin():
        water_etiquette = await db.scalar(
            select(WaterEtiquette)
            .where(WaterEtiquette.id == water_etiquette_id)
            .with_for_update()
        )

        if water_etiquette is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Water etiquette not found",
            )

        existing_translation = await db.scalar(
            select(WaterEtiquetteTranslation).where(
                WaterEtiquetteTranslation.water_etiquette_id == water_etiquette_id,
                WaterEtiquetteTranslation.language == translation.language.value,
            )
        )

        if existing_translation is not None:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Translation already exists",
            )

        now = get_current_time()

        new_translation = WaterEtiquetteTranslation(
            water_etiquette_id=water_etiquette_id,
            title=translation.title,
            description=translation.description,
            language=translation.language.value,
            is_published=False,
            created_at=now,
            modified_at=None,
        )

        water_etiquette.modified_at = now

        db.add(new_translation)
        await db.flush()

        result = transform_water_etiquette_to_response(
            new_translation
        )

    return result


async def update_water_etiquette(
    water_etiquette_id: int,
    water_etiquette: WaterEtiquetteUpdateRequest,
    db: AsyncSession,
) -> WaterEtiquetteResponse:

    async with db.begin():
        translation = await db.scalar(
            select(WaterEtiquetteTranslation)
            .where(
                WaterEtiquetteTranslation.water_etiquette_id == water_etiquette_id,
                WaterEtiquetteTranslation.language == water_etiquette.language.value,
            )
            .with_for_update()
        )

        if translation is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Water etiquette translation not found",
            )

        changes = water_etiquette.model_dump(
            exclude_none=True,
            exclude={"language"},
        )

        if not changes:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="No fields to update",
            )

        for field, value in changes.items():
            setattr(translation, field, value)

        translation.modified_at = get_current_time()

        await db.flush()

        result = transform_water_etiquette_to_response(translation)

    return result


async def toggle_water_etiquette_publication(
    water_etiquette_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession,
) -> None:

    async with db.begin():
        translation = await db.scalar(
            select(WaterEtiquetteTranslation)
            .where(
                WaterEtiquetteTranslation.water_etiquette_id == water_etiquette_id,
                WaterEtiquetteTranslation.language == language.value,
            )
            .with_for_update()
        )

        if translation is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Water etiquette translation not found",
            )

        translation.is_published = not translation.is_published
        translation.modified_at = get_current_time()


async def delete_water_etiquette(
    water_etiquette_id: int,
    db: AsyncSession,
) -> None:

    async with db.begin():
        deleted_id = await db.scalar(
            delete(WaterEtiquette)
            .where(WaterEtiquette.id == water_etiquette_id)
            .returning(WaterEtiquette.id)
        )

        if deleted_id is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Water etiquette not found",
            )
