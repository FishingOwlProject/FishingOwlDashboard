from fastapi import HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from enums import Language
from models.recipe import Recipe, RecipePlTranslation, RecipeEnTranslation
from schemas.recipe import RecipePostRequest, RecipeResponse, RecipeUpdateRequest
from utils import get_current_time

RECIPE_FIELDS = ("fish", "ingredients", "preparation", "how_to_use")

RECIPE_HEADINGS = {
    "pl": ("Polecana na", "Składniki", "Przygotowanie", "Sposób użycia"),
    "en": ("Recommended for", "Ingredients", "Preparation", "How to use"),
}


def translation_details(translation):
    fields = ("name", "content", *RECIPE_FIELDS)
    return {
        field: getattr(translation, field, None)
        for field in fields
    }


def format_recipe_content(fields, language):
    sections = []
    for field, heading in zip(RECIPE_FIELDS, RECIPE_HEADINGS[language]):
        value = fields.get(field)
        if value:
            sections.append(f"{heading}:\n{value}")

    return "\n\n".join(sections)


def translation_create_values(translation, language):
    values = translation.model_dump()
    content = format_recipe_content(values, language) or values["content"]

    if content is None:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT,
            detail=f"Recipe content is required for language {language}",
        )

    values["content"] = content
    return values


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
        "pl": translation_details(pl_translation),
        "en": translation_details(en_translation),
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
        **translation_create_values(recipe.pl, "pl"),
        created_at=time,
        modified_at=time,
    )

    en_translation = RecipeEnTranslation(
        **translation_create_values(recipe.en, "en"),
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
        **translation_details(pl_translation),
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


def apply_translation_update(translation, update, language, modified_at):
    changes = update.model_dump(exclude_none=True)

    if "name" in changes:
        translation.name = changes["name"]

    if any(field in changes for field in RECIPE_FIELDS):
        for field in RECIPE_FIELDS:
            if field in changes:
                setattr(translation, field, changes[field])

        fields = {
            field: getattr(translation, field)
            for field in RECIPE_FIELDS
        }
        translation.content = format_recipe_content(fields, language)
    elif "content" in changes:
        translation.content = changes["content"]
        for field in RECIPE_FIELDS:
            setattr(translation, field, None)

    translation.modified_at = modified_at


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

        apply_translation_update(pl_translation, recipe.pl, "pl", time)

    if recipe.en is not None:
        result = await db.execute(
            select(RecipeEnTranslation)
            .where(RecipeEnTranslation.recipe_id == recipe_id)
        )

        en_translation = result.scalar_one_or_none()

        apply_translation_update(en_translation, recipe.en, "en", time)

    existing_recipe.modified_at = time

    await db.commit()

    return {
        "message": "Recipe updated successfully"
    }
