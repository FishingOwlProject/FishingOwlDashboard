from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from db import get_db
from enums import Language, ExclusiveLanguage, PublicationStatus
from schemas.fishing_method import (
    FishingRigCreate,
    FishingRigUpdateRequest,
    FishingRigResponse,
    FishingTranslationCreate,
)
from services import FishingRigsService


router = APIRouter(
    prefix="/api/v1/fishingRigs",
    tags=["Fishing Rigs"],
)


@router.get(
    "",
    response_model=list[FishingRigResponse],
    status_code=status.HTTP_200_OK,
)
async def get_fishing_rigs(
    language: Language,
    publication_status: PublicationStatus = PublicationStatus.PUBLISHED,
    fishing_method_id: int | None = None,
    fishing_technique_id: int | None = None,
    db: AsyncSession = Depends(get_db),
):
    return await FishingRigsService.get_all_fishing_rigs(
        language,
        publication_status,
        db,
        fishing_method_id,
        fishing_technique_id,
    )


@router.get(
    "/{fishing_rig_id}",
    response_model=FishingRigResponse,
    status_code=status.HTTP_200_OK,
)
async def get_fishing_rig_by_id(
    fishing_rig_id: int,
    language: ExclusiveLanguage,
    publication_status: PublicationStatus = PublicationStatus.ALL,
    db: AsyncSession = Depends(get_db),
):
    return await FishingRigsService.get_fishing_rig_by_id(
        fishing_rig_id,
        language,
        db,
        publication_status,
    )


@router.post(
    "",
    response_model=FishingRigResponse,
    status_code=status.HTTP_201_CREATED,
)
async def post_fishing_rig(
    fishing_rig: FishingRigCreate,
    db: AsyncSession = Depends(get_db),
):
    return await FishingRigsService.create_fishing_rig(
        fishing_rig,
        db,
    )

@router.post(
    "/{fishing_rig_id}/translations",
    response_model=FishingRigResponse,
    status_code=status.HTTP_201_CREATED,
)
async def post_fishing_rig_translation(
    fishing_rig_id: int,
    translation: FishingTranslationCreate,
    db: AsyncSession = Depends(get_db),
):
    return await FishingRigsService.create_fishing_rig_translation(
        fishing_rig_id,
        translation,
        db,
    )


@router.put(
    "/{fishing_rig_id}",
    response_model=FishingRigResponse,
    status_code=status.HTTP_200_OK,
)
async def update_fishing_rig(
    fishing_rig_id: int,
    fishing_rig: FishingRigUpdateRequest,
    db: AsyncSession = Depends(get_db),
):
    return await FishingRigsService.update_fishing_rig(
        fishing_rig_id,
        fishing_rig,
        db,
    )


@router.patch(
    "/{fishing_rig_id}/publication",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def toggle_fishing_rig_publication(
    fishing_rig_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession = Depends(get_db),
):
    await FishingRigsService.toggle_fishing_rig_publication(
        fishing_rig_id,
        language,
        db,
    )


@router.delete(
    "/{fishing_rig_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_fishing_rig(
    fishing_rig_id: int,
    db: AsyncSession = Depends(get_db),
):
    await FishingRigsService.delete_fishing_rig(
        fishing_rig_id,
        db,
    )