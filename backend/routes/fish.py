from fastapi import APIRouter, Depends, status

from db import get_db
from enums import Language
from models.fish import Fish, FishENTranslations, FishPLTranslations
from schemas.fish import FishPostRequest, FishPostResponse
from sqlalchemy.ext.asyncio import AsyncSession

from services import FishService
from utils import get_current_time

# Implement inserting data about recipes, diets, equipments, habitats and adding a fish photo

router = APIRouter(
  prefix='/api/v1/fish'
)

@router.post(
    '', 
    response_model=FishPostResponse,
    status_code=status.HTTP_201_CREATED
)
async def create_fish_endpoint(
    fish: FishPostRequest, 
    db: AsyncSession = Depends(get_db)
):
    fish = await FishService.create_fish(fish, db)

    return FishPostResponse(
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