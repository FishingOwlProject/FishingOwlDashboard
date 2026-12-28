from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from db import get_db
from enums import Language, ExclusiveLanguage, PublicationStatus
from schemas.eco_tip import (
    EcoTipResponse,
    EcoTipTranslationCreate,
    EcoTipUpdateRequest,
)
from services import EcoTipsService


router = APIRouter(
    prefix="/api/v1/ecoTips",
    tags=["Waterside Etiquette"],
)

@router.get(
    "",
    response_model=list[EcoTipResponse],
    status_code=status.HTTP_200_OK,
)
async def get_eco_tips(
    language: Language,
    publication_status: PublicationStatus = PublicationStatus.PUBLISHED,
    db: AsyncSession = Depends(get_db),
):
    return await EcoTipsService.get_all_eco_tips(
        language,
        publication_status,
        db,
    )


@router.get(
    "/{eco_tip_id}",
    response_model=EcoTipResponse,
    status_code=status.HTTP_200_OK,
)
async def get_eco_tip_by_id(
    eco_tip_id: int,
    language: ExclusiveLanguage,
    publication_status: PublicationStatus = PublicationStatus.ALL,
    db: AsyncSession = Depends(get_db),
):
    return await EcoTipsService.get_eco_tip_by_id_and_language(
        eco_tip_id,
        language,
        publication_status,
        db,
    )


@router.post(
    "",
    response_model=EcoTipResponse,
    status_code=status.HTTP_201_CREATED,
)
async def post_eco_tip(
    eco_tip: EcoTipTranslationCreate,
    db: AsyncSession = Depends(get_db),
):
    return await EcoTipsService.create_eco_tip(
        eco_tip,
        db,
    )


@router.post(
    "/{eco_tip_id}/translations",
    response_model=EcoTipResponse,
    status_code=status.HTTP_201_CREATED,
)
async def post_eco_tip_translation(
    eco_tip_id: int,
    translation: EcoTipTranslationCreate,
    db: AsyncSession = Depends(get_db),
):
    return await EcoTipsService.create_eco_tip_translation(
        eco_tip_id,
        translation,
        db,
    )


@router.put(
    "/{eco_tip_id}",
    response_model=EcoTipResponse,
    status_code=status.HTTP_200_OK,
)
async def update_eco_tip(
    eco_tip_id: int,
    eco_tip: EcoTipUpdateRequest,
    db: AsyncSession = Depends(get_db),
):
    return await EcoTipsService.update_eco_tip(
        eco_tip_id,
        eco_tip,
        db,
    )


@router.patch(
    "/{eco_tip_id}/publication",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def toggle_eco_tip_publication(
    eco_tip_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession = Depends(get_db),
):
    await EcoTipsService.toggle_eco_tip_publication(
        eco_tip_id,
        language,
        db,
    )


@router.delete(
    "/{eco_tip_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_eco_tip(
    eco_tip_id: int,
    db: AsyncSession = Depends(get_db),
):
    await EcoTipsService.delete_eco_tip(
        eco_tip_id,
        db,
    )