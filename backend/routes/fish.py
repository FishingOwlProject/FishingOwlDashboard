from fastapi import APIRouter

from db import SessionLocal
from models.fish import Fish, FishENTranslations, FishPLTranslations
from schemas.fish import FishPostRequest, FishPostResponse


router = APIRouter(
  prefix='/api/v1/fish'
)

@router.post("/api/v1/fish", response_model=FishPostResponse)
async def create_fish(fish: FishPostRequest):
    db = SessionLocal()

    try:
        new_fish: Fish = Fish(
            min_protection_length = fish.min_protection_length,
            max_protection_length = fish.max_protection_length,
            is_endangered = fish.is_endangered,
            created_at = fish.created_at,
            modified_at = fish.modified_at
        )

        if fish.language.value == 'en':
            new_fish.fish_en = FishENTranslations(
                name=fish.name,
                description=fish.description,
                appearance=fish.appearance,
                feeding_places=fish.feeding_places,
                preferences=fish.preferences,
                handling=fish.handling,
                created_at=fish.created_at,
                modified_at=fish.modified_at
            )

        elif fish.language.value == 'pl':
            new_fish.fish_pl = FishPLTranslations(
                name=fish.name,
                description=fish.description,
                appearance=fish.appearance,
                feeding_places=fish.feeding_places,
                preferences=fish.preferences,
                handling=fish.handling,
                created_at=fish.created_at,
                modified_at=fish.modified_at
            )


        db.add(new_fish)
        db.commit()
        db.refresh(new_fish)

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

    finally:
        db.close()