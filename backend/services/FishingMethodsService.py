from datetime import datetime, timezone

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from enums import Language, ExclusiveLanguage, PublicationStatus
from models import FishingMethod, FishingTechnique
from schemas.fishing_method import (
    FishingMethodCreate,
    FishingMethodUpdateRequest,
)


async def get_all_fishing_methods(
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
):
    query = select(FishingMethod)

    if language != Language.ALL:
        query = query.where(
            FishingMethod.language == language.value
        )

    if publication_status == PublicationStatus.PUBLISHED:
        query = query.where(
            FishingMethod.is_published.is_(True)
        )

    elif publication_status == PublicationStatus.UNPUBLISHED:
        query = query.where(
            FishingMethod.is_published.is_(False)
        )

    query = query.order_by(FishingMethod.id)

    result = await db.execute(query)

    return result.scalars().all()


async def get_fishing_method_by_id(
    fishing_method_id: int,
    db: AsyncSession,
    publication_status: PublicationStatus = PublicationStatus.ALL,
    *,
    for_update: bool = False,
):
    query = select(FishingMethod).where(
        FishingMethod.id == fishing_method_id
    )

    if publication_status == PublicationStatus.PUBLISHED:
        query = query.where(
            FishingMethod.is_published.is_(True)
        )

    elif publication_status == PublicationStatus.UNPUBLISHED:
        query = query.where(
            FishingMethod.is_published.is_(False)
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


async def create_fishing_method(
    data: FishingMethodCreate,
    db: AsyncSession,
):
    fishing_method = FishingMethod(
        title=data.title,
        content=data.content,
        language=data.language,
        is_published=False,
        created_at=datetime.now(timezone.utc),
        modified_at=None,
    )

    db.add(fishing_method)

    await db.commit()
    await db.refresh(fishing_method)

    return fishing_method


async def update_fishing_method(
    fishing_method_id: int,
    data: FishingMethodUpdateRequest,
    db: AsyncSession,
):
    fishing_method = await get_fishing_method_by_id(
        fishing_method_id,
        db,
        for_update=True,
    )

    update_data = data.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        setattr(fishing_method, field, value)

    fishing_method.modified_at = datetime.now(timezone.utc)

    await db.commit()
    await db.refresh(fishing_method)

    return fishing_method


async def toggle_fishing_method_publication(
    fishing_method_id: int,
    db: AsyncSession,
):
    fishing_method = await get_fishing_method_by_id(
        fishing_method_id,
        db,
        for_update=True,
    )

    fishing_method.is_published = not fishing_method.is_published
    fishing_method.modified_at = datetime.now(timezone.utc)

    await db.commit()


async def delete_fishing_method(
    fishing_method_id: int,
    db: AsyncSession,
):
    fishing_method = await get_fishing_method_by_id(
        fishing_method_id,
        db,
        for_update=True,
    )

    result = await db.execute(
        select(FishingTechnique.id)
        .where(
            FishingTechnique.fishing_method_id == fishing_method_id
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