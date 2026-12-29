from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from db import get_db
from enums import Language, ExclusiveLanguage, PublicationStatus
from schemas.water_etiquette import (
    WaterEtiquetteResponse,
    WaterEtiquetteTranslationCreate,
    WaterEtiquetteUpdateRequest,
)
from services import WaterEtiquetteService


router = APIRouter(
    prefix="/api/v1/waterEtiquette",
    tags=["Waterside Etiquette"],
)


@router.get(
    "",
    response_model=list[WaterEtiquetteResponse],
    status_code=status.HTTP_200_OK,
)
async def get_water_etiquettes(
    language: Language,
    publication_status: PublicationStatus = PublicationStatus.PUBLISHED,
    db: AsyncSession = Depends(get_db),
):
    return await WaterEtiquetteService.get_all_water_etiquettes(
        language,
        publication_status,
        db,
    )


@router.get(
    "/{water_etiquette_id}",
    response_model=WaterEtiquetteResponse,
    status_code=status.HTTP_200_OK,
)
async def get_water_etiquette_by_id(
    water_etiquette_id: int,
    language: ExclusiveLanguage,
    publication_status: PublicationStatus = PublicationStatus.PUBLISHED,
    db: AsyncSession = Depends(get_db),
):
    return await WaterEtiquetteService.get_water_etiquette_by_id_and_language(
        water_etiquette_id,
        language,
        publication_status,
        db,
    )


@router.post(
    "",
    response_model=WaterEtiquetteResponse,
    status_code=status.HTTP_201_CREATED,
)
async def post_water_etiquette(
    water_etiquette: WaterEtiquetteTranslationCreate,
    db: AsyncSession = Depends(get_db),
):
    return await WaterEtiquetteService.create_water_etiquette(
        water_etiquette,
        db,
    )


@router.post(
    "/{water_etiquette_id}/translations",
    response_model=WaterEtiquetteResponse,
    status_code=status.HTTP_201_CREATED,
)
async def post_water_etiquette_translation(
    water_etiquette_id: int,
    translation: WaterEtiquetteTranslationCreate,
    db: AsyncSession = Depends(get_db),
):
    return await WaterEtiquetteService.create_water_etiquette_translation(
        water_etiquette_id,
        translation,
        db,
    )


@router.put(
    "/{water_etiquette_id}",
    response_model=WaterEtiquetteResponse,
    status_code=status.HTTP_200_OK,
)
async def update_water_etiquette(
    water_etiquette_id: int,
    water_etiquette: WaterEtiquetteUpdateRequest,
    db: AsyncSession = Depends(get_db),
):
    return await WaterEtiquetteService.update_water_etiquette(
        water_etiquette_id,
        water_etiquette,
        db,
    )


@router.patch(
    "/{water_etiquette_id}/publication",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def toggle_water_etiquette_publication(
    water_etiquette_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession = Depends(get_db),
):
    await WaterEtiquetteService.toggle_water_etiquette_publication(
        water_etiquette_id,
        language,
        db,
    )


@router.delete(
    "/{water_etiquette_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_water_etiquette(
    water_etiquette_id: int,
    db: AsyncSession = Depends(get_db),
):
    await WaterEtiquetteService.delete_water_etiquette(
        water_etiquette_id,
        db,
    )
