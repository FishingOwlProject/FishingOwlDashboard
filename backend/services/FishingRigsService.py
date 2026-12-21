from datetime import datetime, timezone

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from enums import Language, ExclusiveLanguage, PublicationStatus
from models import (
    FishingMethod,
    FishingTechnique,
    FishingRig,
    FishingRigTranslation,
)
from schemas.fishing_method import (
    FishingRigCreate,
    FishingRigUpdateRequest,
    FishingRigResponse,
    FishingTranslationCreate,
)


def build_fishing_rig_response(
    translation: FishingRigTranslation,
) -> FishingRigResponse:
    fishing_rig = translation.base_fishing_rig

    return FishingRigResponse(
        id=translation.fishing_rig_id,
        title=translation.title,
        content=translation.content,
        language=translation.language,
        isPublished=translation.is_published,
        fishingMethodIds=sorted(
            method.id for method in fishing_rig.methods
        ),
        fishingTechniqueIds=sorted(
            technique.id for technique in fishing_rig.techniques
        ),
    )


async def validate_fishing_methods(
    fishing_method_ids: list[int],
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

    return techniques


async def get_fishing_rig_model(
    fishing_rig_id: int,
    db: AsyncSession,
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


async def get_all_fishing_rigs(
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
    fishing_method_id: int | None = None,
    fishing_technique_id: int | None = None,
):
    query = (
        select(FishingRigTranslation)
        .options(
            selectinload(
                FishingRigTranslation.base_fishing_rig
            ).selectinload(FishingRig.methods),
            selectinload(
                FishingRigTranslation.base_fishing_rig
            ).selectinload(FishingRig.techniques),
        )
    )

    if language != Language.ALL:
        query = query.where(
            FishingRigTranslation.language == language.value
        )

    if publication_status == PublicationStatus.PUBLISHED:
        query = query.where(
            FishingRigTranslation.is_published.is_(True)
        )

    elif publication_status == PublicationStatus.UNPUBLISHED:
        query = query.where(
            FishingRigTranslation.is_published.is_(False)
        )

    if fishing_method_id is not None:
        query = query.where(
            FishingRigTranslation.base_fishing_rig.has(
                FishingRig.methods.any(
                    FishingMethod.id == fishing_method_id
                )
            )
        )

    if fishing_technique_id is not None:
        query = query.where(
            FishingRigTranslation.base_fishing_rig.has(
                FishingRig.techniques.any(
                    FishingTechnique.id == fishing_technique_id
                )
            )
        )

    query = query.order_by(
        FishingRigTranslation.fishing_rig_id,
        FishingRigTranslation.language.desc(),
    )

    result = await db.execute(query)

    translations = result.scalars().all()

    return [
        build_fishing_rig_response(translation)
        for translation in translations
    ]


async def get_fishing_rig_translation(
    fishing_rig_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession,
    publication_status: PublicationStatus = PublicationStatus.ALL,
    *,
    for_update: bool = False,
) -> FishingRigTranslation:
    query = (
        select(FishingRigTranslation)
        .options(
            selectinload(
                FishingRigTranslation.base_fishing_rig
            ).selectinload(FishingRig.methods),
            selectinload(
                FishingRigTranslation.base_fishing_rig
            ).selectinload(FishingRig.techniques),
        )
        .where(
            FishingRigTranslation.fishing_rig_id
            == fishing_rig_id,
            FishingRigTranslation.language
            == language.value,
        )
    )

    if publication_status == PublicationStatus.PUBLISHED:
        query = query.where(
            FishingRigTranslation.is_published.is_(True)
        )

    elif publication_status == PublicationStatus.UNPUBLISHED:
        query = query.where(
            FishingRigTranslation.is_published.is_(False)
        )

    if for_update:
        query = query.with_for_update()

    result = await db.execute(query)

    translation = result.scalar_one_or_none()

    if translation is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail='Fishing rig translation not found.',
        )

    return translation


async def get_fishing_rig_by_id(
    fishing_rig_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession,
    publication_status: PublicationStatus = PublicationStatus.ALL,
):
    translation = await get_fishing_rig_translation(
        fishing_rig_id,
        language,
        db,
        publication_status,
    )

    return build_fishing_rig_response(translation)


async def create_fishing_rig(
    data: FishingRigCreate,
    db: AsyncSession,
):
    techniques = await validate_fishing_techniques(
        data.fishing_technique_ids,
        db,
    )

    methods = await validate_fishing_methods(
        data.fishing_method_ids,
        db,
    )

    now = datetime.now(timezone.utc)

    fishing_rig = FishingRig(
        created_at=now,
        modified_at=None,
        methods=methods,
        techniques=techniques,
    )

    db.add(fishing_rig)

    await db.flush()

    translation = FishingRigTranslation(
        fishing_rig_id=fishing_rig.id,
        title=data.title,
        content=data.content,
        language=data.language,
        is_published=False,
        created_at=now,
        modified_at=None,
    )

    db.add(translation)

    await db.commit()

    return await get_fishing_rig_by_id(
        fishing_rig.id,
        data.language,
        db,
    )


async def create_fishing_rig_translation(
    fishing_rig_id: int,
    data: FishingTranslationCreate,
    db: AsyncSession,
):
    fishing_rig = await get_fishing_rig_model(
        fishing_rig_id,
        db,
        for_update=True,
    )

    result = await db.execute(
        select(FishingRigTranslation.id).where(
            FishingRigTranslation.fishing_rig_id
            == fishing_rig_id,
            FishingRigTranslation.language
            == data.language.value,
        )
    )

    if result.scalar_one_or_none() is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=(
                'Fishing rig translation already exists '
                'for this language.'
            ),
        )

    now = datetime.now(timezone.utc)

    translation = FishingRigTranslation(
        fishing_rig_id=fishing_rig_id,
        title=data.title,
        content=data.content,
        language=data.language,
        is_published=False,
        created_at=now,
        modified_at=None,
    )

    fishing_rig.modified_at = now

    db.add(translation)

    await db.commit()

    return await get_fishing_rig_by_id(
        fishing_rig_id,
        data.language,
        db,
    )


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

    translation = await get_fishing_rig_translation(
        fishing_rig_id,
        data.language,
        db,
        for_update=True,
    )

    update_data = data.model_dump(
        exclude_unset=True,
        exclude={'language'},
    )

    if 'fishing_technique_ids' in update_data:
        technique_ids = update_data.pop(
            'fishing_technique_ids'
        )

        fishing_rig.techniques = await validate_fishing_techniques(
            technique_ids,
            db,
        )

    if 'fishing_method_ids' in update_data:
        method_ids = update_data.pop(
            'fishing_method_ids'
        )

        fishing_rig.methods = await validate_fishing_methods(
            method_ids,
            db,
        )

    now = datetime.now(timezone.utc)

    if update_data:
        for field, value in update_data.items():
            setattr(translation, field, value)

        translation.modified_at = now

    fishing_rig.modified_at = now

    await db.commit()

    return await get_fishing_rig_by_id(
        fishing_rig_id,
        data.language,
        db,
    )


async def toggle_fishing_rig_publication(
    fishing_rig_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession,
):
    fishing_rig = await get_fishing_rig_model(
        fishing_rig_id,
        db,
        for_update=True,
    )

    translation = await get_fishing_rig_translation(
        fishing_rig_id,
        language,
        db,
        for_update=True,
    )

    translation.is_published = not translation.is_published

    now = datetime.now(timezone.utc)

    translation.modified_at = now
    fishing_rig.modified_at = now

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