from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from db import get_db
from enums import Language, ExclusiveLanguage, PublicationStatus
from schemas.fishing_method import (
    FishingTechniqueCreate,
    FishingTechniqueUpdateRequest,
    FishingTechniqueResponse,
    FishingTranslationCreate,
)
from services import FishingTechniquesService


router = APIRouter(
    prefix="/api/v1/fishingTechniques",
    tags=["Fishing Techniques"],
)


@router.get(
    "",
    response_model=list[FishingTechniqueResponse],
    status_code=status.HTTP_200_OK,
)
async def get_fishing_techniques(
    language: Language,
    publication_status: PublicationStatus = PublicationStatus.PUBLISHED,
    fishing_method_id: int | None = None,
    db: AsyncSession = Depends(get_db),
):
    return await FishingTechniquesService.get_all_fishing_techniques(
        language,
        publication_status,
        db,
        fishing_method_id,
    )


@router.get(
    "/{fishing_technique_id}",
    response_model=FishingTechniqueResponse,
    status_code=status.HTTP_200_OK,
)
async def get_fishing_technique_by_id(
    fishing_technique_id: int,
    language: ExclusiveLanguage,
    publication_status: PublicationStatus = PublicationStatus.ALL,
    db: AsyncSession = Depends(get_db),
):
    return await FishingTechniquesService.get_fishing_technique_by_id(
        fishing_technique_id,
        language,
        db,
        publication_status,
    )


@router.post(
    "",
    response_model=FishingTechniqueResponse,
    status_code=status.HTTP_201_CREATED,
)
async def post_fishing_technique(
    fishing_technique: FishingTechniqueCreate,
    db: AsyncSession = Depends(get_db),
):
    return await FishingTechniquesService.create_fishing_technique(
        fishing_technique,
        db,
    )

@router.post(
    "/{fishing_technique_id}/translations",
    response_model=FishingTechniqueResponse,
    status_code=status.HTTP_201_CREATED,
)
async def post_fishing_technique_translation(
    fishing_technique_id: int,
    translation: FishingTranslationCreate,
    db: AsyncSession = Depends(get_db),
):
    return await FishingTechniquesService.create_fishing_technique_translation(
        fishing_technique_id,
        translation,
        db,
    )


@router.put(
    "/{fishing_technique_id}",
    response_model=FishingTechniqueResponse,
    status_code=status.HTTP_200_OK,
)
async def update_fishing_technique(
    fishing_technique_id: int,
    fishing_technique: FishingTechniqueUpdateRequest,
    db: AsyncSession = Depends(get_db),
):
    return await FishingTechniquesService.update_fishing_technique(
        fishing_technique_id,
        fishing_technique,
        db,
    )


@router.patch(
    "/{fishing_technique_id}/publication",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def toggle_fishing_technique_publication(
    fishing_technique_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession = Depends(get_db),
):
    await FishingTechniquesService.toggle_fishing_technique_publication(
        fishing_technique_id,
        language,
        db,
    )


@router.delete(
    "/{fishing_technique_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_fishing_technique(
    fishing_technique_id: int,
    db: AsyncSession = Depends(get_db),
):
    await FishingTechniquesService.delete_fishing_technique(
        fishing_technique_id,
        db,
    )