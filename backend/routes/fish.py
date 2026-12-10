from typing import Annotated

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status

from db import get_db

from enums import ExclusiveLanguage, Language, PublicationStatus
from schemas.fish import FishCreateRequest, FishResponse, FishTranslationCreateRequest, FishUpdateRequest
from sqlalchemy.ext.asyncio import AsyncSession

from services import FishService

# Implement inserting data about recipes, diets, equipments, habitats and adding a fish photo

router = APIRouter(
  prefix='/api/v1/fish',
  tags=['Fish']
)

@router.get(
    '',
    response_model=list[FishResponse],
    status_code=status.HTTP_200_OK
)
async def get_all_fish(
    language: Language,
    publicationStatus: PublicationStatus,
    db = Depends(get_db)
):
    fish = await FishService.get_all_fish(language = language, publication_status = publicationStatus, db = db)

    return fish


@router.get(
    '/search/{queryName}',
    response_model=list[FishResponse],
    status_code=status.HTTP_200_OK
)
async def get_fish_by_query(
    queryName: str, 
    language: Language,
    publicationStatus: PublicationStatus,
    db = Depends(get_db)
):
    fish = await FishService.get_fish_by_query_language_and_publication(queryName, language, publicationStatus, db)

    return fish


@router.get(
    '/{id}',
    response_model=FishResponse,
    status_code=status.HTTP_200_OK
)
async def get_fish_by_id_and_language(
    id: int,
    language: ExclusiveLanguage,
    publicationStatus: PublicationStatus,
    db: AsyncSession = Depends(get_db)
):
    fish = await FishService.get_fish_by_id_and_language(id, language, publicationStatus, db)

    if fish is None:
        if publicationStatus.value == PublicationStatus.PUBLISHED:
            publication_string = ' published'
        elif publicationStatus.value == PublicationStatus.UNPUBLISHED:
            publication_string = ' unpublished'
        else:
            publication_string = ""
            
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"No fish, there's no{publication_string} fish with id = ${id}"
        )

    return fish


@router.post(
    '',
    response_model=FishResponse,
    status_code=status.HTTP_201_CREATED
)
async def create_fish(
    fish: Annotated[str, Form()],
    image: Annotated[UploadFile, File()],
    db: AsyncSession = Depends(get_db)
):
    fish_data = FishCreateRequest.model_validate_json(fish)

    new_fish = await FishService.create_fish(
        fish_data,
        image,
        db
    )

    return new_fish


@router.post(
    '/{id}/fishTranslation',
    response_model=FishResponse,
    status_code=status.HTTP_201_CREATED
)
async def create_fish_translation(
    id: int,
    translation: FishTranslationCreateRequest,
    db: AsyncSession = Depends(get_db)
):
    new_translation = await FishService.create_fish_translation(
        id,
        translation,
        db
    )

    return new_translation


@router.put(
    '/{id}',
    response_model=FishResponse,
    status_code=status.HTTP_200_OK
)
async def update_fish(
    id: int,
    fish: Annotated[str, Form()],
    image: Annotated[UploadFile | None, File()] = None,
    db: AsyncSession = Depends(get_db)
):
    fish_data = FishUpdateRequest.model_validate_json(fish)

    updated_fish = await FishService.update_fish(
        id,
        fish_data,
        image,
        db
    )

    return updated_fish


@router.patch(
    '/{id}/togglePublication',
    status_code=status.HTTP_204_NO_CONTENT
)
async def toggle_fish_publication(
    id: int,
    language: ExclusiveLanguage,
    db: AsyncSession = Depends(get_db)
):
    await FishService.toggle_fish_publication(id, language, db)

@router.delete(
    '/{id}',
    status_code=status.HTTP_204_NO_CONTENT
)
async def delete_fish(
    id: int,
    db: AsyncSession = Depends(get_db)
):
    await FishService.delete_fish(id, db)