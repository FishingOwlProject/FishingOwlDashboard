from datetime import datetime, timezone

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from enums import Language, ExclusiveLanguage, PublicationStatus
from models import FishingMethod, FishingTechnique, FishingRig
from schemas.fishing_method import (
    FishingRigCreate,
    FishingRigUpdateRequest,
    FishingRigResponse,
)


def build_fishing_rig_response(
    fishing_rig: FishingRig,
) -> FishingRigResponse:
    return FishingRigResponse(
        id=fishing_rig.id,
        title=fishing_rig.title,
        content=fishing_rig.content,
        language=fishing_rig.language,
        isPublished=fishing_rig.is_published,
        fishingMethodIds=sorted(
            method.id for method in fishing_rig.methods
        ),
        fishingTechniqueIds=sorted(
            technique.id for technique in fishing_rig.techniques
        ),
    )


async def validate_fishing_methods(
    fishing_method_ids: list[int],
    language: ExclusiveLanguage,
    db: AsyncSession,
) -> list[FishingMethod]:
    if not fishing_method_ids:
        return []

    unique_ids = set(fishing_method_ids)

    result = await db.execute(
        select(FishingMethod)
        .where(FishingMethod.id.in_(unique_ids))
        .order_by(FishingMethod.id)
        .with_for_update()
    )

    methods = list(result.scalars().all())

    if len(methods) != len(unique_ids):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail='One or more fishing methods were not found.',
        )

    for method in methods:
        if method.language != language:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=(
                    'Fishing methods and fishing rig '
                    'must have the same language.'
                ),
            )

    result = await db.execute(
        select(FishingTechnique.id)
        .where(
            FishingTechnique.fishing_method_id.in_(unique_ids)
        )
        .limit(1)
    )

    if result.scalar_one_or_none() is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=(
                'Cannot assign a rig directly to a fishing '
                'method that has techniques.'
            ),
        )

    return methods


async def validate_fishing_techniques(
    fishing_technique_ids: list[int],
    language: ExclusiveLanguage,
    db: AsyncSession,
) -> list[FishingTechnique]:
    if not fishing_technique_ids:
        return []

    unique_ids = set(fishing_technique_ids)

    result = await db.execute(
        select(FishingTechnique)
        .where(FishingTechnique.id.in_(unique_ids))
        .order_by(FishingTechnique.id)
        .with_for_update()
    )

    techniques = list(result.scalars().all())

    if len(techniques) != len(unique_ids):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail='One or more fishing techniques were not found.',
        )

    for technique in techniques:
        if technique.language != language:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=(
                    'Fishing techniques and fishing rig '
                    'must have the same language.'
                ),
            )

    return techniques


async def get_all_fishing_rigs(
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
    fishing_method_id: int | None = None,
    fishing_technique_id: int | None = None,
):
    query = select(FishingRig).options(
        selectinload(FishingRig.methods),
        selectinload(FishingRig.techniques),
    )

    if language != Language.ALL:
        query = query.where(
            FishingRig.language == language.value
        )

    if publication_status == PublicationStatus.PUBLISHED:
        query = query.where(
            FishingRig.is_published.is_(True)
        )

    elif publication_status == PublicationStatus.UNPUBLISHED:
        query = query.where(
            FishingRig.is_published.is_(False)
        )

    if fishing_method_id is not None:
        query = query.where(
            FishingRig.methods.any(
                FishingMethod.id == fishing_method_id
            )
        )

    if fishing_technique_id is not None:
        query = query.where(
            FishingRig.techniques.any(
                FishingTechnique.id == fishing_technique_id
            )
        )

    query = query.order_by(FishingRig.id)

    result = await db.execute(query)

    fishing_rigs = result.scalars().all()

    return [
        build_fishing_rig_response(rig)
        for rig in fishing_rigs
    ]


async def get_fishing_rig_model(
    fishing_rig_id: int,
    db: AsyncSession,
    publication_status: PublicationStatus = PublicationStatus.ALL,
    *,
    for_update: bool = False,
) -> FishingRig:
    query = (
        select(FishingRig)
        .options(
            selectinload(FishingRig.methods),
            selectinload(FishingRig.techniques),
        )
        .where(FishingRig.id == fishing_rig_id)
    )

    if publication_status == PublicationStatus.PUBLISHED:
        query = query.where(
            FishingRig.is_published.is_(True)
        )

    elif publication_status == PublicationStatus.UNPUBLISHED:
        query = query.where(
            FishingRig.is_published.is_(False)
        )

    if for_update:
        query = query.with_for_update()

    result = await db.execute(query)

    fishing_rig = result.scalar_one_or_none()

    if fishing_rig is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail='Fishing rig not found.',
        )

    return fishing_rig


async def get_fishing_rig_by_id(
    fishing_rig_id: int,
    db: AsyncSession,
    publication_status: PublicationStatus = PublicationStatus.ALL,
):
    fishing_rig = await get_fishing_rig_model(
        fishing_rig_id,
        db,
        publication_status,
    )

    return build_fishing_rig_response(fishing_rig)


async def create_fishing_rig(
    data: FishingRigCreate,
    db: AsyncSession,
):
    techniques = await validate_fishing_techniques(
        data.fishing_technique_ids,
        data.language,
        db,
    )

    methods = await validate_fishing_methods(
        data.fishing_method_ids,
        data.language,
        db,
    )

    fishing_rig = FishingRig(
        title=data.title,
        content=data.content,
        language=data.language,
        is_published=False,
        created_at=datetime.now(timezone.utc),
        modified_at=None,
        methods=methods,
        techniques=techniques,
    )

    db.add(fishing_rig)

    await db.flush()

    response = build_fishing_rig_response(fishing_rig)

    await db.commit()

    return response


async def update_fishing_rig(
    fishing_rig_id: int,
    data: FishingRigUpdateRequest,
    db: AsyncSession,
):
    fishing_rig = await get_fishing_rig_model(
        fishing_rig_id,
        db,
        for_update=True,
    )

    update_data = data.model_dump(exclude_unset=True)

    if 'fishing_technique_ids' in update_data:
        technique_ids = update_data.pop(
            'fishing_technique_ids'
        )

        fishing_rig.techniques = await validate_fishing_techniques(
            technique_ids,
            fishing_rig.language,
            db,
        )

    if 'fishing_method_ids' in update_data:
        method_ids = update_data.pop(
            'fishing_method_ids'
        )

        fishing_rig.methods = await validate_fishing_methods(
            method_ids,
            fishing_rig.language,
            db,
        )

    for field, value in update_data.items():
        setattr(fishing_rig, field, value)

    fishing_rig.modified_at = datetime.now(timezone.utc)

    await db.flush()

    response = build_fishing_rig_response(fishing_rig)

    await db.commit()

    return response


async def toggle_fishing_rig_publication(
    fishing_rig_id: int,
    db: AsyncSession,
):
    fishing_rig = await get_fishing_rig_model(
        fishing_rig_id,
        db,
        for_update=True,
    )

    fishing_rig.is_published = not fishing_rig.is_published
    fishing_rig.modified_at = datetime.now(timezone.utc)

    await db.commit()


async def delete_fishing_rig(
    fishing_rig_id: int,
    db: AsyncSession,
):
    fishing_rig = await get_fishing_rig_model(
        fishing_rig_id,
        db,
        for_update=True,
    )

    await db.delete(fishing_rig)
    await db.commit()