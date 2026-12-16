
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from schemas.recipe import RecipeTranslationCreate
from schemas.recipe.RecipeResponse import RecipeResponse
from schemas.recipe import RecipeUpdateRequest

from enums import ExclusiveLanguage, Language, PublicationStatus

from services import RecipesService
from db import get_db


router = APIRouter(
    prefix="/api/v1/recipes",
    tags=["Recipes"],
)


@router.get(
    "",
    response_model=list[RecipeResponse],
    status_code=status.HTTP_200_OK,
)
async def get_recipes(
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession = Depends(get_db),
):
    return await RecipesService.get_all_recipes(
        language,
        publication_status,
        db,
    )


@router.get(
    "/{recipe_id}",
    response_model=RecipeResponse,
    status_code=status.HTTP_200_OK,
)
async def get_recipe_by_id(
    recipe_id: int,
    language: ExclusiveLanguage,
    publication_status: PublicationStatus = PublicationStatus.ALL,
    db: AsyncSession = Depends(get_db),
):
    recipe = await RecipesService.get_recipe_by_id_and_language(
        recipe_id,
        language,
        publication_status,
        db,
    )

    if recipe is None:
        from fastapi import HTTPException

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Recipe not found",
        )

    return recipe


@router.post(
    "",
    response_model=RecipeResponse,
    status_code=status.HTTP_201_CREATED,
)
async def post_recipe(
    recipe: RecipeTranslationCreate,
    db: AsyncSession = Depends(get_db),
):
    return await RecipesService.create_recipe(
        recipe,
        db,
    )


@router.post(
    "/{recipe_id}/translations",
    response_model=RecipeResponse,
    status_code=status.HTTP_201_CREATED,
)
async def post_recipe_translation(
    recipe_id: int,
    translation: RecipeTranslationCreate,
    db: AsyncSession = Depends(get_db),
):
    result = await RecipesService.create_recipe_translation(
        recipe_id,
        translation,
        db,
    )

    if result is None:
        from fastapi import HTTPException

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Recipe not found",
        )

    return result


@router.patch(
    "/{recipe_id}/publication",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def toggle_recipe_publication(
    recipe_id: int,
    language: ExclusiveLanguage,
    db: AsyncSession = Depends(get_db),
):
    await RecipesService.toggle_recipe_publication(
        recipe_id,
        language,
        db,
    )


@router.put(
    "/{recipe_id}",
    status_code=status.HTTP_200_OK,
)
async def update_recipe(
    recipe_id: int,
    recipe: RecipeUpdateRequest,
    db: AsyncSession = Depends(get_db),
):
    return await RecipesService.update_recipe(
        recipe_id,
        recipe,
        db,
    )


@router.delete(
    "/{recipe_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_recipe(
    recipe_id: int,
    db: AsyncSession = Depends(get_db),
):
    await RecipesService.delete_recipe(
        recipe_id,
        db,
    )
