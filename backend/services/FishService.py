from fastapi import HTTPException, status

from models.fish import Fish, FishEnTranslation, FishPlTranslation
from schemas.fish import FishPostRequest, FishResponse, FishUpdateRequest
from enums import Language
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import func, select, update, delete
from sqlalchemy.orm import selectinload
from utils import get_current_time

from utils import get_current_time

def get_translation_table(language: Language):
    if language == Language.EN:
        return FishEnTranslation

    if language == Language.PL:
        return FishPlTranslation

    raise HTTPException(
        status_code=400,
        detail="Unsupported language"
    )


def transform_fish_to_response(
    fish: FishEnTranslation | FishPlTranslation,
):
    return FishResponse(
        id=fish.base_fish.id,
        min_protection_length= fish.base_fish.min_protection_length,
        max_protection_length =fish.base_fish.max_protection_length,
        is_endangered=fish.base_fish.is_endangered,
        name=fish.name,
        description=fish.description,
        appearance=fish.appearance,
        feeding_places=fish.feeding_places,
        preferences=fish.preferences,
        handling=fish.handling,
    )


async def raise_error_if_fish_exists(
    name: str,
    translation_table: FishEnTranslation | FishPlTranslation,
    db: AsyncSession,
    exclude_fish_id: int | None = None,
) -> None:
    query = (
        select(translation_table)
        .where(
            func.lower(translation_table.name) == func.lower(name)
        )
    )

    if exclude_fish_id is not None:
        query = query.where(
            translation_table.fish_id != exclude_fish_id
        )

    fish_exists = await db.scalar(query)

    if fish_exists:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Name error, Fish with name {name} already exists"
        )


async def get_all_fish(
    language: Language,
    is_endangered: bool | None,
    db: AsyncSession,
   
) -> list[FishResponse]:
    translation_table = get_translation_table(language)

    async with db.begin():
        stmt = select(translation_table).options(selectinload(translation_table.base_fish))

        if is_endangered is not None:
            stmt = stmt.where(translation_table.base_fish.has(is_endangered=is_endangered))
        result = await db.scalars(
            stmt
        )
    
    fish = result.all()
    
    return [
        transform_fish_to_response(f)
        for f in fish
    ]


async def get_fish_by_id(
    id: int,
    language: Language,
    db: AsyncSession
) -> FishResponse:
    translation_table = get_translation_table(language)

    async with db.begin():
        fish = await db.scalar(
            select(translation_table)
            .options(selectinload(translation_table.base_fish))
            .where(translation_table.fish_id == id)
        )

    if not fish:
        raise HTTPException(
            status_code=404,
            detail="Fish not found"
        )

    return transform_fish_to_response(fish)


async def get_fish_by_query(
    queryName: str, 
    language: Language,
    db: AsyncSession
) -> list[FishResponse]:

    translation_table = get_translation_table(language)

    async with db.begin():    
        result = await db.scalars(
            select(translation_table)
            .options(selectinload(translation_table.base_fish))
            .filter(
                func.lower(translation_table.name)
                .ilike(f'{queryName}%')
            )
        )

        fish = result.all()
        
        if not fish:
            raise HTTPException(
                status_code=404,
                detail="Fish not found"
            )
    
    return [
        transform_fish_to_response(f)
        for f in fish
    ]


async def create_fish(
    fish: FishPostRequest,
    db: AsyncSession,
) -> FishResponse:
    translation_table = get_translation_table(fish.language)
    
    async with db.begin():
        await raise_error_if_fish_exists(
            name=fish.name, 
            translation_table=translation_table, 
            db=db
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
            fish_translation = FishEnTranslation(
                name=fish.name,
                description=fish.description,
                appearance=fish.appearance,
                feeding_places=fish.feeding_places,
                preferences=fish.preferences,
                handling=fish.handling,
                created_at=time,
                modified_at=time,
            )

            new_fish.fish_en = fish_translation


        elif fish.language == Language.PL:
            fish_translation = FishPlTranslation(
                name=fish.name,
                description=fish.description,
                appearance=fish.appearance,
                feeding_places=fish.feeding_places,
                preferences=fish.preferences,
                handling=fish.handling,
                created_at=time,
                modified_at=time,
            )
            
            new_fish.fish_pl = fish_translation

        db.add(new_fish)

        await db.flush()

    return FishResponse(
        id=new_fish.id,
        appearance=fish_translation.appearance,
        description=fish_translation.description,
        feeding_places=fish_translation.feeding_places,
        handling=fish_translation.handling,
        is_endangered=new_fish.is_endangered,
        max_protection_length=new_fish.max_protection_length,
        min_protection_length=new_fish.min_protection_length,
        name=fish_translation.name,
        preferences=fish_translation.preferences,
    )


async def update_fish(
    id: int,
    fish_update: FishUpdateRequest,
    db: AsyncSession,
):
    translation_table = get_translation_table(fish_update.language)
    now = get_current_time()
    
    async with db.begin():
        fish = await db.scalar(
            select(translation_table)
            .where(translation_table.fish_id == id)
        )

        if not fish:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Fish not found"
            )

        await raise_error_if_fish_exists(
            name=fish_update.name,
            translation_table=translation_table,
            db=db,
            exclude_fish_id=id,
        )

        await db.execute(
            update(Fish)
            .where(Fish.id == id)
            .values(
                min_protection_length=fish_update.min_protection_length,
                max_protection_length=fish_update.max_protection_length,
                is_endangered=fish_update.is_endangered,
                modified_at=now,
            )
        )

        await db.execute(
            update(translation_table)
            .where(translation_table.fish_id == id)
            .values(
                name=fish_update.name,
                description=fish_update.description,
                appearance=fish_update.appearance,
                feeding_places=fish_update.feeding_places,
                preferences=fish_update.preferences,
                handling=fish_update.handling,
                modified_at=now,
            )
        )

    fish = await get_fish_by_id(id, fish_update.language, db)
    
    return fish


async def delete_fish(
    id: int,
    db: AsyncSession
):
    async with db.begin():
        await db.execute(
            delete(FishEnTranslation)
            .where(FishEnTranslation.fish_id == id)
        )
        
        await db.execute(
            delete(FishPlTranslation)
            .where(FishPlTranslation.fish_id == id)
        )

        await db.execute(
            delete(Fish)
            .where(Fish.id == id)
        )
