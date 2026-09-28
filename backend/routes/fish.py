from fastapi import APIRouter, Depends, status

from db import get_db

from schemas.fish import FishPostRequest, FishResponse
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
    language: str,
    db = Depends(get_db)
):
    fish = await FishService.get_all_fish(language, db)

    return [
        FishResponse(
            id=f.base_fish.id,
            min_protection_length= f.base_fish.min_protection_length,
            max_protection_length =f.base_fish.max_protection_length,
            is_endangered=f.base_fish.is_endangered,
            name=f.name,
            description=f.description,
            appearance=f.appearance,
            feeding_places=f.feeding_places,
            preferences=f.preferences,
            handling=f.handling,
        )
        for f in fish
    ]


@router.get(
    '/search/{queryName}',
    response_model=list[FishResponse],
    status_code=status.HTTP_200_OK
)
async def get_fish_by_query(
    queryName: str, 
    language: str, 
    db = Depends(get_db)
):
    fish = await FishService.get_fish_by_query(queryName, language, db)

    return [
        FishResponse(
            min_protection_length= f.base_fish.min_protection_length,
            max_protection_length =f.base_fish.max_protection_length,
            is_endangered=f.base_fish.is_endangered,
            name=f.name,
            description=f.description,
            appearance=f.appearance,
            feeding_places=f.feeding_places,
            preferences=f.preferences,
            handling=f.handling,
        )
        for f in fish
    ]


@router.post(
    '', 
    response_model=FishResponse,
    status_code=status.HTTP_201_CREATED
)
async def create_fish_endpoint(
    fish: FishPostRequest, 
    db: AsyncSession = Depends(get_db)
):
    fish = await FishService.create_fish(fish, db)

    return FishResponse(
        name=fish.name,
        min_protection_length=fish.min_protection_length,
        max_protection_length=fish.max_protection_length,
        is_endangered=fish.is_endangered,
        description=fish.description,
        appearance=fish.appearance,
        feeding_places=fish.feeding_places,
        preferences=fish.preferences,
        handling=fish.handling
    )
