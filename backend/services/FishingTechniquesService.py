from datetime import datetime, timezone

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from enums import Language, ExclusiveLanguage, PublicationStatus
from models import (
    FishingTechnique,
    FishingTechniqueTranslation,
)
from models.fishingMethod import fishing_method_rigs
from schemas.fishing_method import (
    FishingTechniqueCreate,
    FishingTechniqueUpdateRequest,
    FishingTechniqueResponse,
    FishingTranslationCreate,
)
from services.FishingMethodsService import (
    get_fishing_method_model,
)


def build_fishing_technique_response(
    translation: FishingTechniqueTranslation,
) -> FishingTechniqueResponse:
    return FishingTechniqueResponse(
        id=translation.fishing_technique_id,
        title=translation.title,
        content=translation.content,
        language=translation.language,
        isPublished=translation.is_published,
        fishingMethodId=(
            translation.base_fishing_technique.fishing_method_id
        ),
    )


async def validate_fishing_method(
    fishing_method_id: int,
    db: AsyncSession,
):
    await get_fishing_method_model(
        fishing_method_id,
        db,
        for_update=True,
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


async def get_fishing_technique_model(
    fishing_technique_id: int,
    db: AsyncSession,
    *,
    for_update: bool = False,
) -> FishingTechnique:
    query = select(FishingTechnique).where(
        FishingTechnique.id == fishing_technique_id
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


async def get_all_fishing_techniques(
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
    fishing_method_id: int | None = None,
):
    query = (
        select(FishingTechniqueTranslation)
        .options(
            selectinload(
                FishingTechniqueTranslation.base_fishing_technique
            )
        )
    )

    if language != Language.ALL:
        query = query.where(
            FishingTechniqueTranslation.language
            == language.value
        )

    if publication_status == PublicationStatus.PUBLISHED:
        query = query.where(
            FishingTechniqueTranslation.is_published.is_(True)
        )

    elif publication_status == PublicationStatus.UNPUBLISHED:
        query = query.where(
            FishingTechniqueTranslation.is_published.is_(False)
        )

    if fishing_method_id is not None:
        query = query.where(
            FishingTechniqueTranslation.base_fishing_technique.has(
                FishingTechnique.fishing_method_id
                == fishing_method_id
            )
        )

    query = query.order_by(
        FishingTechniqueTranslation.fishing_technique_id,
        FishingTechniqueTranslation.language.desc(),
    )

    result = await db.execute(query)

    translations = result.scalars().all()

    return [
        build_fishing_technique_response(translation)
        for translation in translations
    ]


async def get_fishing_technique_translation(
    fishing_technique_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession,
    publication_status: PublicationStatus = PublicationStatus.ALL,
    *,
    for_update: bool = False,
) -> FishingTechniqueTranslation:
    query = (
        select(FishingTechniqueTranslation)
        .options(
            selectinload(
                FishingTechniqueTranslation.base_fishing_technique
            )
        )
        .where(
            FishingTechniqueTranslation.fishing_technique_id
            == fishing_technique_id,
            FishingTechniqueTranslation.language
            == language.value,
        )
    )

    if publication_status == PublicationStatus.PUBLISHED:
        query = query.where(
            FishingTechniqueTranslation.is_published.is_(True)
        )

    elif publication_status == PublicationStatus.UNPUBLISHED:
        query = query.where(
            FishingTechniqueTranslation.is_published.is_(False)
        )

    if for_update:
        query = query.with_for_update()

    result = await db.execute(query)

    translation = result.scalar_one_or_none()

    if translation is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail='Fishing technique translation not found.',
        )

    return translation


async def get_fishing_technique_by_id(
    fishing_technique_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession,
    publication_status: PublicationStatus = PublicationStatus.ALL,
):
    translation = await get_fishing_technique_translation(
        fishing_technique_id,
        language,
        db,
        publication_status,
    )

    return build_fishing_technique_response(translation)


async def create_fishing_technique(
    data: FishingTechniqueCreate,
    db: AsyncSession,
):
    await validate_fishing_method(
        data.fishing_method_id,
        db,
    )

    now = datetime.now(timezone.utc)

    fishing_technique = FishingTechnique(
        fishing_method_id=data.fishing_method_id,
        created_at=now,
        modified_at=None,
    )

    db.add(fishing_technique)

    await db.flush()

    translation = FishingTechniqueTranslation(
        fishing_technique_id=fishing_technique.id,
        title=data.title,
        content=data.content,
        language=data.language,
        is_published=False,
        created_at=now,
        modified_at=None,
    )

    db.add(translation)

    await db.commit()

    return await get_fishing_technique_by_id(
        fishing_technique.id,
        data.language,
        db,
    )


async def create_fishing_technique_translation(
    fishing_technique_id: int,
    data: FishingTranslationCreate,
    db: AsyncSession,
):
    fishing_technique = await get_fishing_technique_model(
        fishing_technique_id,
        db,
        for_update=True,
    )

    result = await db.execute(
        select(FishingTechniqueTranslation.id).where(
            FishingTechniqueTranslation.fishing_technique_id
            == fishing_technique_id,
            FishingTechniqueTranslation.language
            == data.language.value,
        )
    )

    if result.scalar_one_or_none() is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=(
                'Fishing technique translation already exists '
                'for this language.'
            ),
        )

    now = datetime.now(timezone.utc)

    translation = FishingTechniqueTranslation(
        fishing_technique_id=fishing_technique_id,
        title=data.title,
        content=data.content,
        language=data.language,
        is_published=False,
        created_at=now,
        modified_at=None,
    )

    fishing_technique.modified_at = now

    db.add(translation)

    await db.commit()

    return await get_fishing_technique_by_id(
        fishing_technique_id,
        data.language,
        db,
    )


async def update_fishing_technique(
    fishing_technique_id: int,
    data: FishingTechniqueUpdateRequest,
    db: AsyncSession,
):
    fishing_technique = await get_fishing_technique_model(
        fishing_technique_id,
        db,
        for_update=True,
    )

    translation = await get_fishing_technique_translation(
        fishing_technique_id,
        data.language,
        db,
        for_update=True,
    )

    update_data = data.model_dump(
        exclude_unset=True,
        exclude={'language'},
    )

    if 'fishing_method_id' in update_data:
        fishing_method_id = update_data.pop(
            'fishing_method_id'
        )

        if fishing_method_id != fishing_technique.fishing_method_id:
            await validate_fishing_method(
                fishing_method_id,
                db,
            )

            fishing_technique.fishing_method_id = fishing_method_id

    now = datetime.now(timezone.utc)

    if update_data:
        for field, value in update_data.items():
            setattr(translation, field, value)

        translation.modified_at = now

    fishing_technique.modified_at = now

    await db.commit()

    return await get_fishing_technique_by_id(
        fishing_technique_id,
        data.language,
        db,
    )


async def toggle_fishing_technique_publication(
    fishing_technique_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession,
):
    fishing_technique = await get_fishing_technique_model(
        fishing_technique_id,
        db,
        for_update=True,
    )

    translation = await get_fishing_technique_translation(
        fishing_technique_id,
        language,
        db,
        for_update=True,
    )

    translation.is_published = not translation.is_published

    now = datetime.now(timezone.utc)

    translation.modified_at = now
    fishing_technique.modified_at = now

    await db.commit()


async def delete_fishing_technique(
    fishing_technique_id: int,
    db: AsyncSession,
):
    fishing_technique = await get_fishing_technique_model(
        fishing_technique_id,
        db,
        for_update=True,
    )

    await db.delete(fishing_technique)
    await db.commit()