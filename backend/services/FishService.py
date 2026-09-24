from fastapi import HTTPException, status

from models.fish import Fish, FishEnTranslation, FishPlTranslation
from schemas.fish import FishPostRequest
from enums import Language
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import func, select 

from utils import get_current_time


async def get_all_fish(
    language: str,
    db: AsyncSession
) -> list[Fish]:
    translation_table = (
            FishEnTranslation
            if language == Language.EN
            else FishPlTranslation
        )
    
    if not translation_table:
        raise HTTPException(
            status_code=400,
            detail="Unsupported language"
        )

    async with db.begin():
        fish = await db.scalars(
            select(translation_table, Fish)
            .join(Fish)
        )

    return fish 


async def get_fish_by_query(
    queryName: str, 
    language: str,
    db: AsyncSession
) -> list[Fish]:

    translation_table = (
            FishEnTranslation
            if language == Language.EN
            else FishPlTranslation
    )
    
    if not translation_table:
        raise HTTPException(
            status_code=400,
            detail="Unsupported language"
        )

    async with db.begin():    
        fish = await db.scalars(
            select(translation_table, Fish)
            .join(Fish)
            .filter(
                func.lower(translation_table.name)
                .ilike(f'{queryName}%')
            )
        )
        
        if not fish:
            raise HTTPException(
                status_code=404,
                detail="Fish not found"
            )

    return fish


async def create_fish(
    fish: FishPostRequest,
    db: AsyncSession,
) -> Fish:
    async with db.begin():
        fish_translation = (
            FishEnTranslation
            if fish.language == Language.EN
            else FishPlTranslation
        )
        
        fish_exists = await db.scalar(
            select(
                select(1)
                .select_from(Fish)
                .join(fish_translation)
                .where(
                    func.lower(fish_translation.name) == func.lower(fish.name)
                )
                .exists()
            )
        )

        if fish_exists:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"Exists error, Fish with name {fish.name} already exists"
            )

        time = get_current_time()

        new_fish = Fish(
            min_protection_length=fish.min_protection_length,
            max_protection_length=fish.max_protection_length,
            is_endangered=fish.is_endangered,
            created_at=time,
            modified_at=time,
        )

        if fish.language == Language.EN:
            new_fish.fish_en = FishEnTranslation(
                name=fish.name,
                description=fish.description,
                appearance=fish.appearance,
                feeding_places=fish.feeding_places,
                preferences=fish.preferences,
                handling=fish.handling,
                created_at=time,
                modified_at=time,
            )

        elif fish.language == Language.PL:
            new_fish.fish_pl = FishPlTranslation(
                name=fish.name,
                description=fish.description,
                appearance=fish.appearance,
                feeding_places=fish.feeding_places,
                preferences=fish.preferences,
                handling=fish.handling,
                created_at=time,
                modified_at=time,
            )

        db.add(new_fish)

    return fish
