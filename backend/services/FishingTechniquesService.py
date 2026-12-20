from datetime import datetime, timezone

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from enums import Language, ExclusiveLanguage, PublicationStatus
from models import FishingTechnique
from models.fishingMethod import fishing_method_rigs
from schemas.fishing_method import (
    FishingTechniqueCreate,
    FishingTechniqueUpdateRequest,
)
from services.FishingMethodsService import (
    get_fishing_method_by_id,
)


async def validate_fishing_method(
    fishing_method_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession,
):
    fishing_method = await get_fishing_method_by_id(
        fishing_method_id,
        db,
        for_update=True,
    )

    if fishing_method.language != language:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=(
                'Fishing method and fishing technique '
                'must have the same language.'
            ),
        )

    result = await db.execute(
        select(fishing_method_rigs.c.fishing_rig_id)
        .where(
            fishing_method_rigs.c.fishing_method_id
            == fishing_method_id
        )
        .limit(1)
    )

    if result.scalar_one_or_none() is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=(
                'Cannot assign a fishing technique to a method '
                'that already has directly assigned rigs.'
            ),
        )


async def get_all_fishing_techniques(
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
    fishing_method_id: int | None = None,
):
    query = select(FishingTechnique)

    if language != Language.ALL:
        query = query.where(
            FishingTechnique.language == language.value
        )

    if publication_status == PublicationStatus.PUBLISHED:
        query = query.where(
            FishingTechnique.is_published.is_(True)
        )

    elif publication_status == PublicationStatus.UNPUBLISHED:
        query = query.where(
            FishingTechnique.is_published.is_(False)
        )

    if fishing_method_id is not None:
        query = query.where(
            FishingTechnique.fishing_method_id
            == fishing_method_id
        )

    query = query.order_by(FishingTechnique.id)

    result = await db.execute(query)

    return result.scalars().all()


async def get_fishing_technique_by_id(
    fishing_technique_id: int,
    db: AsyncSession,
    publication_status: PublicationStatus = PublicationStatus.ALL,
    *,
    for_update: bool = False,
):
    query = select(FishingTechnique).where(
        FishingTechnique.id == fishing_technique_id
    )

    if publication_status == PublicationStatus.PUBLISHED:
        query = query.where(
            FishingTechnique.is_published.is_(True)
        )

    elif publication_status == PublicationStatus.UNPUBLISHED:
        query = query.where(
            FishingTechnique.is_published.is_(False)
        )

    if for_update:
        query = query.with_for_update()

    result = await db.execute(query)

    fishing_technique = result.scalar_one_or_none()

    if fishing_technique is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail='Fishing technique not found.',
        )

    return fishing_technique


async def create_fishing_technique(
    data: FishingTechniqueCreate,
    db: AsyncSession,
):
    await validate_fishing_method(
        data.fishing_method_id,
        data.language,
        db,
    )

    fishing_technique = FishingTechnique(
        title=data.title,
        content=data.content,
        language=data.language,
        fishing_method_id=data.fishing_method_id,
        is_published=False,
        created_at=datetime.now(timezone.utc),
        modified_at=None,
    )

    db.add(fishing_technique)

    await db.commit()
    await db.refresh(fishing_technique)

    return fishing_technique


async def update_fishing_technique(
    fishing_technique_id: int,
    data: FishingTechniqueUpdateRequest,
    db: AsyncSession,
):
    fishing_technique = await get_fishing_technique_by_id(
        fishing_technique_id,
        db,
        for_update=True,
    )

    update_data = data.model_dump(exclude_unset=True)

    if 'fishing_method_id' in update_data:
        await validate_fishing_method(
            update_data['fishing_method_id'],
            fishing_technique.language,
            db,
        )

    for field, value in update_data.items():
        setattr(fishing_technique, field, value)

    fishing_technique.modified_at = datetime.now(timezone.utc)

    await db.commit()
    await db.refresh(fishing_technique)

    return fishing_technique


async def toggle_fishing_technique_publication(
    fishing_technique_id: int,
    db: AsyncSession,
):
    fishing_technique = await get_fishing_technique_by_id(
        fishing_technique_id,
        db,
        for_update=True,
    )

    fishing_technique.is_published = (
        not fishing_technique.is_published
    )

    fishing_technique.modified_at = datetime.now(timezone.utc)

    await db.commit()


async def delete_fishing_technique(
    fishing_technique_id: int,
    db: AsyncSession,
):
    fishing_technique = await get_fishing_technique_by_id(
        fishing_technique_id,
        db,
        for_update=True,
    )

    await db.delete(fishing_technique)
    await db.commit()