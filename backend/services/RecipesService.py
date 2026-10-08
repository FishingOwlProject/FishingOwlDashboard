from fastapi import HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from enums import Language
from models.recipe import Recipe, RecipePlTranslation, RecipeEnTranslation
from schemas.recipe import RecipePostRequest, RecipeResponse, RecipeUpdateRequest
from utils import get_current_time

async def get_all_recipes(
  language: Language,
  db: AsyncSession
) -> list[RecipeEnTranslation | RecipePlTranslation]:
  recipe_translation = (
    RecipePlTranslation
    if language == Language.PL
    else RecipeEnTranslation
  )
  
  if not recipe_translation:
    raise HTTPException(
      status_code=400,
      detail="Unsupported language"
    )

  recipes = await db.scalars(
    select(
      recipe_translation
    )
  )

  return recipes


async def get_recipe_by_id(
    recipe_id: int,
    db: AsyncSession,
):
    recipe = await db.get(Recipe, recipe_id)

    if recipe is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Recipe not found"
        )

    pl_result = await db.execute(
        select(RecipePlTranslation)
        .where(RecipePlTranslation.recipe_id == recipe_id)
    )
    pl_translation = pl_result.scalar_one_or_none()

    en_result = await db.execute(
        select(RecipeEnTranslation)
        .where(RecipeEnTranslation.recipe_id == recipe_id)
    )
    en_translation = en_result.scalar_one_or_none()

    return {
        "id": recipe.id,
        "pl": {
            "name": pl_translation.name if pl_translation else None,
            "content": pl_translation.content if pl_translation else None,
        },
        "en": {
            "name": en_translation.name if en_translation else None,
            "content": en_translation.content if en_translation else None,
        },
    }


async def create_recipe(
    recipe: RecipePostRequest,
    db: AsyncSession,
) -> RecipeResponse:
    pl_recipe_exists = await db.scalar(
        select(
            select(1)
            .select_from(RecipePlTranslation)
            .where(
                func.lower(RecipePlTranslation.name)
                == func.lower(recipe.pl.name)
            )
            .exists()
        )
    )

    if pl_recipe_exists:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Recipe with Polish name {recipe.pl.name} already exists"
        )

    en_recipe_exists = await db.scalar(
        select(
            select(1)
            .select_from(RecipeEnTranslation)
            .where(
                func.lower(RecipeEnTranslation.name)
                == func.lower(recipe.en.name)
            )
            .exists()
        )
    )

    if en_recipe_exists:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Recipe with English name {recipe.en.name} already exists"
        )

    time = get_current_time()

    new_recipe = Recipe(
        created_at=time,
        modified_at=time,
    )

    pl_translation = RecipePlTranslation(
        name=recipe.pl.name,
        content=recipe.pl.content,
        created_at=time,
        modified_at=time,
    )

    en_translation = RecipeEnTranslation(
        name=recipe.en.name,
        content=recipe.en.content,
        created_at=time,
        modified_at=time,
    )

    new_recipe.recipe_pl = pl_translation
    new_recipe.recipe_en = en_translation

    db.add(new_recipe)

    await db.flush()

    recipe_id = new_recipe.id

    response = RecipeResponse(
        id=recipe_id,
        name=recipe.pl.name,
        content=recipe.pl.content,
    )

    await db.commit()

    return response


async def delete_recipe(
    recipe_id: int,
    db: AsyncSession
) -> None:
    recipe = await db.get(Recipe, recipe_id)

    if recipe is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Recipe not found"
        )

    await db.delete(recipe)
    await db.commit()


async def update_recipe(
    recipe_id: int,
    recipe: RecipeUpdateRequest,
    db: AsyncSession,
):
    existing_recipe = await db.get(Recipe, recipe_id)

    if existing_recipe is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Recipe not found"
        )

    time = get_current_time()

    if recipe.pl is not None:
        result = await db.execute(
            select(RecipePlTranslation)
            .where(RecipePlTranslation.recipe_id == recipe_id)
        )

        pl_translation = result.scalar_one_or_none()

        if pl_translation is not None:
            if recipe.pl.name is not None:
                pl_translation.name = recipe.pl.name

            if recipe.pl.content is not None:
                pl_translation.content = recipe.pl.content

            pl_translation.modified_at = time

    if recipe.en is not None:
        result = await db.execute(
            select(RecipeEnTranslation)
            .where(RecipeEnTranslation.recipe_id == recipe_id)
        )

        en_translation = result.scalar_one_or_none()

        if en_translation is not None:
            if recipe.en.name is not None:
                en_translation.name = recipe.en.name

            if recipe.en.content is not None:
                en_translation.content = recipe.en.content

            en_translation.modified_at = time

    existing_recipe.modified_at = time

    await db.commit()

    return {
        "message": "Recipe updated successfully"
    }
