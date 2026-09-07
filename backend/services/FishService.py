from schemas.fish import FishPostRequest, FishPostResponse
from enums import Language
from models.fish import Fish, FishENTranslations, FishPLTranslations
from sqlalchemy.ext.asyncio import AsyncSession

from utils import get_current_time


async def create_fish(
    fish: FishPostRequest,
    db: AsyncSession,
) -> Fish:

    time = get_current_time()

    new_fish = Fish(
        min_protection_length=fish.min_protection_length,
        max_protection_length=fish.max_protection_length,
        is_endangered=fish.is_endangered,
        created_at=time,
        modified_at=time,
    )

    if fish.language == Language.EN:
        new_fish.fish_en = FishENTranslations(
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
        new_fish.fish_pl = FishPLTranslations(
            name=fish.name,
            description=fish.description,
            appearance=fish.appearance,
            feeding_places=fish.feeding_places,
            preferences=fish.preferences,
            handling=fish.handling,
            created_at=time,
            modified_at=time,
        )

    async with db.begin():
        db.add(new_fish)

    return fish
