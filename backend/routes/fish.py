from fastapi import APIRouter, Depends, status

from db import get_db

from enums import Language
from schemas.fish import FishPostRequest, FishResponse, FishUpdateRequest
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
    is_endangered: bool | None = None,
    db = Depends(get_db)
):
    fish = await FishService.get_all_fish(language = language, is_endangered = is_endangered, db = db)

    return fish


@router.get(
    '/search/{queryName}',
    response_model=list[FishResponse],
    status_code=status.HTTP_200_OK
)
async def get_fish_by_query(
    queryName: str, 
    language: Language, 
    db = Depends(get_db)
):
    fish = await FishService.get_fish_by_query(queryName, language, db)

    return fish


@router.get(
    '/{id}',
    response_model=FishResponse,
    status_code=status.HTTP_200_OK
)
async def get_fish_by_id(
    id: int,
    language: Language,
    db: AsyncSession = Depends(get_db)
):
    fish = await FishService.get_fish_by_id(id, language, db)

    return fish


@router.post(
    '', 
    response_model=FishResponse,
    status_code=status.HTTP_201_CREATED
)
async def create_fish(
    fish: FishPostRequest, 
    db: AsyncSession = Depends(get_db)
):
    new_fish = await FishService.create_fish(fish, db)

    return new_fish


@router.put(
    '/{id}',
    response_model=FishResponse,
    status_code=status.HTTP_200_OK
)
async def update_fish(
    id: int,
    fish: FishUpdateRequest,
    db: AsyncSession = Depends(get_db)
):
    fish = await FishService.update_fish(id, fish, db)

    return fish


@router.delete(
    '/{id}',
    status_code=status.HTTP_204_NO_CONTENT
)
async def delete_fish(
    id: int,
    db: AsyncSession = Depends(get_db)
):
    await FishService.delete_fish(id, db)