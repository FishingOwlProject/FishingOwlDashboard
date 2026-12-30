from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from auth import REQUIRE_AUTH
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


# Admin reads: login required, drafts included.
# Keep these above "/{fishing_technique_id}", or "admin" is read as an id.

@router.get(
    "/admin",
    response_model=list[FishingTechniqueResponse],
    dependencies=REQUIRE_AUTH,
)
async def get_admin_fishing_techniques(
    language: Language,
    publication_status: PublicationStatus = PublicationStatus.ALL,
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
    "/admin/{fishing_technique_id}",
    response_model=FishingTechniqueResponse,
    dependencies=REQUIRE_AUTH,
)
async def get_admin_fishing_technique_by_id(
    fishing_technique_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession = Depends(get_db),
):
    return await FishingTechniquesService.get_fishing_technique_by_id(
        fishing_technique_id,
        language,
        db,
        PublicationStatus.ALL,
    )


# Public reads: published content only

@router.get(
    "",
    response_model=list[FishingTechniqueResponse],
)
async def get_fishing_techniques(
    language: Language,
    fishing_method_id: int | None = None,
    db: AsyncSession = Depends(get_db),
):
    return await FishingTechniquesService.get_all_fishing_techniques(
        language,
        PublicationStatus.PUBLISHED,
        db,
        fishing_method_id,
    )


@router.get(
    "/{fishing_technique_id}",
    response_model=FishingTechniqueResponse,
)
async def get_fishing_technique_by_id(
    fishing_technique_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession = Depends(get_db),
):
    return await FishingTechniquesService.get_fishing_technique_by_id(
        fishing_technique_id,
        language,
        db,
        PublicationStatus.PUBLISHED,
    )


# Changes: login required

@router.post(
    "",
    response_model=FishingTechniqueResponse,
    status_code=status.HTTP_201_CREATED,
    dependencies=REQUIRE_AUTH,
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
    dependencies=REQUIRE_AUTH,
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
    dependencies=REQUIRE_AUTH,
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
    dependencies=REQUIRE_AUTH,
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
    dependencies=REQUIRE_AUTH,
)
async def delete_fishing_technique(
    fishing_technique_id: int,
    db: AsyncSession = Depends(get_db),
):
    await FishingTechniquesService.delete_fishing_technique(
        fishing_technique_id,
        db,
    )
