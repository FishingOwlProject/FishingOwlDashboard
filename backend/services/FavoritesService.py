from datetime import datetime, timezone
import hashlib
import secrets
from typing import Literal

from fastapi import HTTPException
from sqlalchemy import delete, select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from enums import Language
from models.favorite import FavoriteOwner, SavedItem
from models.fish import Fish
from models.educationMaterial import EducationMaterial
from services.FishService import (
    get_translation_table,
    transform_fish_to_response,
)
from services.EducationMaterialsService import serialize_material


FavoriteKind = Literal["fish", "material"]


async def create_session(db: AsyncSession):
    token = secrets.token_urlsafe(32)

    owner = FavoriteOwner(
        token_hash=hashlib.sha256(token.encode()).hexdigest(),
        created_at=datetime.now(timezone.utc),
    )

    db.add(owner)
    await db.commit()

    return {"token": token}


async def get_owner(
    token: str,
    db: AsyncSession,
) -> FavoriteOwner:
    if not token or len(token) > 256:
        raise HTTPException(
            status_code=401,
            detail="Favorite session required",
        )

    digest = hashlib.sha256(token.encode()).hexdigest()

    owner = await db.scalar(
        select(FavoriteOwner).where(
            FavoriteOwner.token_hash == digest
        )
    )

    if owner is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid favorite session",
        )

    return owner


async def get_favorites(
    language: Language,
    owner: FavoriteOwner,
    db: AsyncSession,
):
    result = await db.scalars(
        select(SavedItem)
        .where(SavedItem.owner_id == owner.id)
        .order_by(
            SavedItem.created_at.desc(),
            SavedItem.id.desc(),
        )
    )
    saved_items = result.all()

    fish_ids = [
        item.fish_id
        for item in saved_items
        if item.fish_id is not None
    ]

    material_ids = [
        item.material_id
        for item in saved_items
        if item.material_id is not None
    ]

    translation = get_translation_table(language)

    fish_result = await db.scalars(
        select(translation)
        .options(selectinload(translation.base_fish))
        .where(translation.fish_id.in_(fish_ids))
    )

    materials_result = await db.scalars(
        select(EducationMaterial)
        .options(
            selectinload(EducationMaterial.translations),
            selectinload(EducationMaterial.levels),
        )
        .where(
            EducationMaterial.id.in_(material_ids),
            EducationMaterial.is_published.is_(True),
        )
    )

    fish_by_id = {
        item.fish_id: transform_fish_to_response(item)
        for item in fish_result.all()
    }

    material_by_id = {
        item.id: serialize_material(
            item,
            language,
            is_favorite=True,
        )
        for item in materials_result.all()
    }

    return {
        "fish_ids": fish_ids,
        "material_ids": material_ids,
        "fish": [
            fish_by_id[item_id]
            for item_id in fish_ids
            if item_id in fish_by_id
        ],
        "materials": [
            material_by_id[item_id]
            for item_id in material_ids
            if material_by_id.get(item_id)
        ],
    }


async def add_favorite(
    kind: FavoriteKind,
    item_id: int,
    owner: FavoriteOwner,
    db: AsyncSession,
):
    target = Fish if kind == "fish" else EducationMaterial

    query = select(target).where(target.id == item_id)

    if kind == "material":
        query = query.where(
            EducationMaterial.is_published.is_(True)
        )

    if await db.scalar(query) is None:
        raise HTTPException(
            status_code=404,
            detail="Item not found",
        )

    column = "fish_id" if kind == "fish" else "material_id"

    statement = (
        insert(SavedItem)
        .values(
            owner_id=owner.id,
            **{column: item_id},
            created_at=datetime.now(timezone.utc),
        )
        .on_conflict_do_nothing()
    )

    await db.execute(statement)
    await db.commit()

    return {"is_favorite": True}


async def remove_favorite(
    kind: FavoriteKind,
    item_id: int,
    owner: FavoriteOwner,
    db: AsyncSession,
):
    column = (
        SavedItem.fish_id
        if kind == "fish"
        else SavedItem.material_id
    )

    await db.execute(
        delete(SavedItem).where(
            SavedItem.owner_id == owner.id,
            column == item_id,
        )
    )

    await db.commit()

    return {"is_favorite": False}