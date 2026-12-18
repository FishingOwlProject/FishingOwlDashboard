from fastapi import HTTPException, status
from sqlalchemy import select, delete
from sqlalchemy.ext.asyncio import AsyncSession

from enums import Language, ExclusiveLanguage, PublicationStatus
from models.ecoTip import EcoTip, EcoTipTranslation
from schemas.eco_tip import (
    EcoTipResponse,
    EcoTipTranslationCreate,
    EcoTipUpdateRequest,
)
from utils import get_current_time


def transform_eco_tip_to_response(
    translation: EcoTipTranslation,
) -> EcoTipResponse:
    return EcoTipResponse(
        id=translation.eco_tip_id,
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
            EcoTipTranslation.is_published.is_(True)
        )

    if publication_status == PublicationStatus.UNPUBLISHED:
        return statement.where(
            EcoTipTranslation.is_published.is_(False)
        )

    return statement


async def get_all_eco_tips(
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
) -> list[EcoTipResponse]:

    statement = select(EcoTipTranslation)

    if language != Language.ALL:
        statement = statement.where(
            EcoTipTranslation.language == language.value
        )

    statement = apply_publication_filter(
        statement,
        publication_status,
    )

    statement = statement.order_by(
        EcoTipTranslation.eco_tip_id,
        EcoTipTranslation.language.desc(),
    )

    translations = (await db.scalars(statement)).all()

    return [
        transform_eco_tip_to_response(translation)
        for translation in translations
    ]


async def get_eco_tip_by_id_and_language(
    eco_tip_id: int,
    language: ExclusiveLanguage,
    publication_status: PublicationStatus,
    db: AsyncSession,
) -> EcoTipResponse:

    statement = select(EcoTipTranslation).where(
        EcoTipTranslation.eco_tip_id == eco_tip_id,
        EcoTipTranslation.language == language.value,
    )

    statement = apply_publication_filter(
        statement,
        publication_status,
    )

    translation = await db.scalar(statement)

    if translation is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Eco tip translation not found",
        )

    return transform_eco_tip_to_response(translation)


async def create_eco_tip(
    eco_tip: EcoTipTranslationCreate,
    db: AsyncSession,
) -> EcoTipResponse:

    now = get_current_time()

    async with db.begin():
        new_eco_tip = EcoTip(
            created_at=now,
            modified_at=None,
        )

        db.add(new_eco_tip)
        await db.flush()

        translation = EcoTipTranslation(
            eco_tip_id=new_eco_tip.id,
            title=eco_tip.title,
            description=eco_tip.description,
            language=eco_tip.language.value,
            is_published=False,
            created_at=now,
            modified_at=None,
        )

        db.add(translation)
        await db.flush()

        result = transform_eco_tip_to_response(translation)

    return result


async def create_eco_tip_translation(
    eco_tip_id: int,
    translation: EcoTipTranslationCreate,
    db: AsyncSession,
) -> EcoTipResponse:

    async with db.begin():
        eco_tip = await db.scalar(
            select(EcoTip)
            .where(EcoTip.id == eco_tip_id)
            .with_for_update()
        )

        if eco_tip is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Eco tip not found",
            )

        existing_translation = await db.scalar(
            select(EcoTipTranslation).where(
                EcoTipTranslation.eco_tip_id == eco_tip_id,
                EcoTipTranslation.language == translation.language.value,
            )
        )

        if existing_translation is not None:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Translation already exists",
            )

        now = get_current_time()

        new_translation = EcoTipTranslation(
            eco_tip_id=eco_tip_id,
            title=translation.title,
            description=translation.description,
            language=translation.language.value,
            is_published=False,
            created_at=now,
            modified_at=None,
        )

        eco_tip.modified_at = now

        db.add(new_translation)
        await db.flush()

        result = transform_eco_tip_to_response(
            new_translation
        )

    return result


async def update_eco_tip(
    eco_tip_id: int,
    eco_tip: EcoTipUpdateRequest,
    db: AsyncSession,
) -> EcoTipResponse:

    async with db.begin():
        translation = await db.scalar(
            select(EcoTipTranslation)
            .where(
                EcoTipTranslation.eco_tip_id == eco_tip_id,
                EcoTipTranslation.language == eco_tip.language.value,
            )
            .with_for_update()
        )

        if translation is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Eco tip translation not found",
            )

        changes = eco_tip.model_dump(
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

        result = transform_eco_tip_to_response(translation)

    return result


async def toggle_eco_tip_publication(
    eco_tip_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession,
) -> None:

    async with db.begin():
        translation = await db.scalar(
            select(EcoTipTranslation)
            .where(
                EcoTipTranslation.eco_tip_id == eco_tip_id,
                EcoTipTranslation.language == language.value,
            )
            .with_for_update()
        )

        if translation is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Eco tip translation not found",
            )

        translation.is_published = not translation.is_published
        translation.modified_at = get_current_time()


async def delete_eco_tip(
    eco_tip_id: int,
    db: AsyncSession,
) -> None:

    async with db.begin():
        deleted_id = await db.scalar(
            delete(EcoTip)
            .where(EcoTip.id == eco_tip_id)
            .returning(EcoTip.id)
        )

        if deleted_id is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Eco tip not found",
            )