from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from db import get_db
from enums import Language, ExclusiveLanguage, PublicationStatus
from schemas.fishing_method import (
    FishingMethodCreate,
    FishingMethodUpdateRequest,
    FishingMethodResponse,
    FishingTranslationCreate,
)
from services import FishingMethodsService


router = APIRouter(
    prefix="/api/v1/fishingMethods",
    tags=["Fishing Methods"],
)


@router.get(
    "",
    response_model=list[FishingMethodResponse],
    status_code=status.HTTP_200_OK,
)
async def get_fishing_methods(
    language: Language,
    publication_status: PublicationStatus = PublicationStatus.PUBLISHED,
    db: AsyncSession = Depends(get_db),
):
    return await FishingMethodsService.get_all_fishing_methods(
        language,
        publication_status,
        db,
    )


@router.get(
    "/{fishing_method_id}",
    response_model=FishingMethodResponse,
    status_code=status.HTTP_200_OK,
)
async def get_fishing_method_by_id(
    fishing_method_id: int,
    language: ExclusiveLanguage,
    publication_status: PublicationStatus = PublicationStatus.ALL,
    db: AsyncSession = Depends(get_db),
):
    return await FishingMethodsService.get_fishing_method_by_id(
        fishing_method_id,
        language,
        db,
        publication_status,
    )


@router.post(
    "",
    response_model=FishingMethodResponse,
    status_code=status.HTTP_201_CREATED,
)
async def post_fishing_method(
    fishing_method: FishingMethodCreate,
    db: AsyncSession = Depends(get_db),
):
    return await FishingMethodsService.create_fishing_method(
        fishing_method,
        db,
    )

@router.post(
    "/{fishing_method_id}/translations",
    response_model=FishingMethodResponse,
    status_code=status.HTTP_201_CREATED,
)
async def post_fishing_method_translation(
    fishing_method_id: int,
    translation: FishingTranslationCreate,
    db: AsyncSession = Depends(get_db),
):
    return await FishingMethodsService.create_fishing_method_translation(
        fishing_method_id,
        translation,
        db,
    )


@router.put(
    "/{fishing_method_id}",
    response_model=FishingMethodResponse,
    status_code=status.HTTP_200_OK,
)
async def update_fishing_method(
    fishing_method_id: int,
    fishing_method: FishingMethodUpdateRequest,
    db: AsyncSession = Depends(get_db),
):
    return await FishingMethodsService.update_fishing_method(
        fishing_method_id,
        fishing_method,
        db,
    )


@router.patch(
    "/{fishing_method_id}/publication",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def toggle_fishing_method_publication(
    fishing_method_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession = Depends(get_db),
):
    await FishingMethodsService.toggle_fishing_method_publication(
        fishing_method_id,
        language,
        db,
    )


@router.delete(
    "/{fishing_method_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_fishing_method(
    fishing_method_id: int,
    db: AsyncSession = Depends(get_db),
):
    await FishingMethodsService.delete_fishing_method(
        fishing_method_id,
        db,
    )