from datetime import datetime, timezone

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from enums import Language, ExclusiveLanguage, PublicationStatus
from models import (
    FishingMethod,
    FishingMethodTranslation,
    FishingTechnique,
)
from schemas.fishing_method import (
    FishingMethodCreate,
    FishingMethodUpdateRequest,
    FishingMethodResponse,
    FishingTranslationCreate,
)


def build_fishing_method_response(
    translation: FishingMethodTranslation,
) -> FishingMethodResponse:
    return FishingMethodResponse(
        id=translation.fishing_method_id,
        title=translation.title,
        content=translation.content,
        language=translation.language,
        isPublished=translation.is_published,
    )


async def get_fishing_method_model(
    fishing_method_id: int,
    db: AsyncSession,
    *,
    for_update: bool = False,
) -> FishingMethod:
    query = select(FishingMethod).where(
        FishingMethod.id == fishing_method_id
    )

    if for_update:
        query = query.with_for_update()

    result = await db.execute(query)

    fishing_method = result.scalar_one_or_none()

    if fishing_method is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail='Fishing method not found.',
        )

    return fishing_method


async def get_all_fishing_methods(
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
):
    query = select(FishingMethodTranslation)

    if language != Language.ALL:
        query = query.where(
            FishingMethodTranslation.language == language.value
        )

    if publication_status == PublicationStatus.PUBLISHED:
        query = query.where(
            FishingMethodTranslation.is_published.is_(True)
        )

    elif publication_status == PublicationStatus.UNPUBLISHED:
        query = query.where(
            FishingMethodTranslation.is_published.is_(False)
        )

    query = query.order_by(
        FishingMethodTranslation.fishing_method_id,
        FishingMethodTranslation.language.desc(),
    )

    result = await db.execute(query)

    translations = result.scalars().all()

    return [
        build_fishing_method_response(translation)
        for translation in translations
    ]


async def get_fishing_method_translation(
    fishing_method_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession,
    publication_status: PublicationStatus = PublicationStatus.ALL,
    *,
    for_update: bool = False,
) -> FishingMethodTranslation:
    query = select(FishingMethodTranslation).where(
        FishingMethodTranslation.fishing_method_id
        == fishing_method_id,
        FishingMethodTranslation.language == language.value,
    )

    if publication_status == PublicationStatus.PUBLISHED:
        query = query.where(
            FishingMethodTranslation.is_published.is_(True)
        )

    elif publication_status == PublicationStatus.UNPUBLISHED:
        query = query.where(
            FishingMethodTranslation.is_published.is_(False)
        )

    if for_update:
        query = query.with_for_update()

    result = await db.execute(query)

    translation = result.scalar_one_or_none()

    if translation is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail='Fishing method translation not found.',
        )

    return translation


async def get_fishing_method_by_id(
    fishing_method_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession,
    publication_status: PublicationStatus = PublicationStatus.ALL,
):
    translation = await get_fishing_method_translation(
        fishing_method_id,
        language,
        db,
        publication_status,
    )

    return build_fishing_method_response(translation)


async def create_fishing_method(
    data: FishingMethodCreate,
    db: AsyncSession,
):
    now = datetime.now(timezone.utc)

    fishing_method = FishingMethod(
        created_at=now,
        modified_at=None,
    )

    db.add(fishing_method)

    await db.flush()

    translation = FishingMethodTranslation(
        fishing_method_id=fishing_method.id,
        title=data.title,
        content=data.content,
        language=data.language,
        is_published=False,
        created_at=now,
        modified_at=None,
    )

    db.add(translation)

    await db.commit()
    await db.refresh(translation)

    return build_fishing_method_response(translation)


async def create_fishing_method_translation(
    fishing_method_id: int,
    data: FishingTranslationCreate,
    db: AsyncSession,
):
    fishing_method = await get_fishing_method_model(
        fishing_method_id,
        db,
        for_update=True,
    )

    result = await db.execute(
        select(FishingMethodTranslation.id).where(
            FishingMethodTranslation.fishing_method_id
            == fishing_method_id,
            FishingMethodTranslation.language
            == data.language.value,
        )
    )

    if result.scalar_one_or_none() is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=(
                'Fishing method translation already exists '
                'for this language.'
            ),
        )

    now = datetime.now(timezone.utc)

    translation = FishingMethodTranslation(
        fishing_method_id=fishing_method_id,
        title=data.title,
        content=data.content,
        language=data.language,
        is_published=False,
        created_at=now,
        modified_at=None,
    )

    fishing_method.modified_at = now

    db.add(translation)

    await db.commit()
    await db.refresh(translation)

    return build_fishing_method_response(translation)


async def update_fishing_method(
    fishing_method_id: int,
    data: FishingMethodUpdateRequest,
    db: AsyncSession,
):
    fishing_method = await get_fishing_method_model(
        fishing_method_id,
        db,
        for_update=True,
    )

    translation = await get_fishing_method_translation(
        fishing_method_id,
        data.language,
        db,
        for_update=True,
    )

    update_data = data.model_dump(
        exclude_unset=True,
        exclude={'language'},
    )

    for field, value in update_data.items():
        setattr(translation, field, value)

    now = datetime.now(timezone.utc)

    translation.modified_at = now
    fishing_method.modified_at = now

    await db.commit()
    await db.refresh(translation)

    return build_fishing_method_response(translation)


async def toggle_fishing_method_publication(
    fishing_method_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession,
):
    fishing_method = await get_fishing_method_model(
        fishing_method_id,
        db,
        for_update=True,
    )

    translation = await get_fishing_method_translation(
        fishing_method_id,
        language,
        db,
        for_update=True,
    )

    translation.is_published = not translation.is_published

    now = datetime.now(timezone.utc)

    translation.modified_at = now
    fishing_method.modified_at = now

    await db.commit()


async def delete_fishing_method(
    fishing_method_id: int,
    db: AsyncSession,
):
    fishing_method = await get_fishing_method_model(
        fishing_method_id,
        db,
        for_update=True,
    )

    result = await db.execute(
        select(FishingTechnique.id)
        .where(
            FishingTechnique.fishing_method_id
            == fishing_method_id
        )
        .limit(1)
    )

    if result.scalar_one_or_none() is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=(
                'Cannot delete a fishing method '
                'that has assigned techniques.'
            ),
        )

    await db.delete(fishing_method)
    await db.commit()