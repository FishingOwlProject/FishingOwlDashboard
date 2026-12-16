
from sqlalchemy import and_, func, select, update, delete
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi import HTTPException, status

from models.recipe import Recipe, RecipeTranslation
from schemas.recipe import RecipeResponse, RecipeUpdateRequest
from schemas.recipe import RecipeTranslationCreate
from enums import Language, ExclusiveLanguage, PublicationStatus
from utils import get_current_time


RECIPE_FIELDS = (
    "fish",
    "ingredients",
    "preparation",
    "how_to_use",
)


def transform_recipe_to_response(
    recipe: Recipe,
    translation: RecipeTranslation,
) -> RecipeResponse:
    return RecipeResponse(
        id=recipe.id,
        language=translation.language,
        name=translation.name,
        fish=translation.fish,
        ingredients=translation.ingredients,
        preparation=translation.preparation,
        how_to_use=translation.how_to_use,
        is_published=translation.is_published
    )


def base_recipe_select_statement():
    return (
        select(Recipe, RecipeTranslation)
        .join(
            RecipeTranslation,
            Recipe.id == RecipeTranslation.recipe_id,
        )
    )


async def raise_error_if_recipe_translation_exists(
    name: str,
    language: ExclusiveLanguage,
    db: AsyncSession,
) -> None:

    stmt = select(RecipeTranslation.id).where(
        and_(
            func.lower(RecipeTranslation.name) == func.lower(name),
            RecipeTranslation.language == language.value,
        )
    )

    recipe_exists = await db.scalar(stmt)

    if recipe_exists is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=(
                f"Recipe with name '{name}' "
                f"already exists in {language.value.upper()}."
            ),
        )


async def get_all_recipes(
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
) -> list[RecipeResponse]:

    stmt = base_recipe_select_statement()

    if language != Language.ALL:
        stmt = stmt.where(
            RecipeTranslation.language == language.value
        )

    if publication_status != PublicationStatus.ALL:
        stmt = stmt.where(
            RecipeTranslation.is_published == (
                publication_status == PublicationStatus.PUBLISHED
            )
        )

    async with db.begin():
        result = await db.execute(stmt)
        rows = result.all()

    return [
        transform_recipe_to_response(recipe, translation)
        for recipe, translation in rows
    ]


async def get_recipe_by_id_and_language(
    id: int,
    language: ExclusiveLanguage,
    publication_status: PublicationStatus,
    db: AsyncSession,
) -> RecipeResponse | None:

    stmt = (
        base_recipe_select_statement()
        .where(
            and_(
                Recipe.id == id,
                RecipeTranslation.language == language.value,
            )
        )
    )

    if publication_status != PublicationStatus.ALL:
        stmt = stmt.where(
            RecipeTranslation.is_published == (
                publication_status == PublicationStatus.PUBLISHED
            )
        )

    async with db.begin():
        result = await db.execute(stmt)
        row = result.one_or_none()

    if row is None:
        return None

    recipe, translation = row

    return transform_recipe_to_response(recipe, translation)


async def create_recipe(
    recipe: RecipeTranslationCreate,
    db: AsyncSession,
) -> RecipeResponse:

    now = get_current_time()

    async with db.begin():

        await raise_error_if_recipe_translation_exists(
            name=recipe.name,
            language=recipe.language,
            db=db,
        )

        new_recipe = Recipe(
            created_at=now,
            modified_at=now,
        )

        translation = RecipeTranslation(
            name=recipe.name,
            language=recipe.language.value,
            fish=recipe.fish,
            ingredients=recipe.ingredients,
            preparation=recipe.preparation,
            how_to_use=recipe.how_to_use,
            is_published=False,
            created_at=now,
            modified_at=now,
        )

        new_recipe.recipe_translations.append(translation)

        db.add(new_recipe)

        await db.flush()

    return transform_recipe_to_response(
        new_recipe,
        translation,
    )


async def create_recipe_translation(
    recipe_id: int,
    translation: RecipeTranslationCreate,
    db: AsyncSession,
) -> RecipeResponse | None:

    now = get_current_time()

    async with db.begin():

        recipe = await db.get(Recipe, recipe_id)

        if recipe is None:
            return None

        existing_translation = await db.scalar(
            select(RecipeTranslation.id).where(
                RecipeTranslation.recipe_id == recipe_id,
                RecipeTranslation.language == translation.language.value,
            )
        )

        if existing_translation is not None:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=(
                    f"Recipe already has a "
                    f"{translation.language.value.upper()} translation."
                ),
            )

        new_translation = RecipeTranslation(
            recipe_id=recipe_id,
            name=translation.name,
            language=translation.language.value,
            fish=translation.fish,
            ingredients=translation.ingredients,
            preparation=translation.preparation,
            how_to_use=translation.how_to_use,
            is_published=False,
            created_at=now,
            modified_at=now,
        )

        db.add(new_translation)

        recipe.modified_at = now

        await db.flush()

    return transform_recipe_to_response(
        recipe,
        new_translation,
    )


async def update_recipe(
    recipe_id: int,
    recipe: RecipeUpdateRequest,
    db: AsyncSession,
) -> dict:

    now = get_current_time()

    async with db.begin():

        existing_recipe = await db.get(Recipe, recipe_id)

        if existing_recipe is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Recipe not found",
            )

        translation = await db.scalar(
            select(RecipeTranslation).where(
                RecipeTranslation.recipe_id == recipe_id,
                RecipeTranslation.language == recipe.language.value,
            )
        )

        if translation is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Recipe translation not found",
            )

        changes = recipe.model_dump(exclude_unset=True)

        for field in (
            "name",
            "content",
            "fish",
            "ingredients",
            "preparation",
            "how_to_use",
        ):
            if field in changes:
                setattr(translation, field, changes[field])

        translation.modified_at = now
        existing_recipe.modified_at = now

    return {"message": "Recipe updated successfully"}


async def toggle_recipe_publication(
    id: int,
    language: ExclusiveLanguage,
    db: AsyncSession,
) -> None:

    now = get_current_time()

    async with db.begin():

        result = await db.execute(
            update(RecipeTranslation)
            .where(
                RecipeTranslation.recipe_id == id,
                RecipeTranslation.language == language.value,
            )
            .values(
                is_published=~RecipeTranslation.is_published,
                modified_at=now,
            )
        )

        if result.rowcount == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Recipe translation not found",
            )


async def delete_recipe(
    id: int,
    db: AsyncSession,
) -> None:

    async with db.begin():

        recipe = await db.get(Recipe, id)

        if recipe is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Recipe not found",
            )

        await db.delete(recipe)
