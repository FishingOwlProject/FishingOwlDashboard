from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from schemas.recipe import RecipeUpdateRequest
from enums import Language
from schemas.recipe.RecipeResponse import RecipeResponse
from schemas.recipe import RecipePostRequest
from services import RecipesService
from db import get_db


router = APIRouter(
    prefix='/api/v1/recipes',
    tags=['Recipes']
)

@router.get(
    '',
    response_model=list[RecipeResponse],
    status_code=status.HTTP_200_OK
)
async def get_recipes(
    language: Language,
    db: AsyncSession = Depends(get_db)
):
    recipes = await RecipesService.get_all_recipes(language, db)

    return [
        RecipeResponse(
            id=recipe.id,
            name=recipe.name,
            content=recipe.content
        )
        for recipe in recipes
    ]

@router.get('/{recipe_id}')
async def get_recipe_by_id(
    recipe_id: int,
    db: AsyncSession = Depends(get_db),
):
    return await RecipesService.get_recipe_by_id(
        recipe_id,
        db
    )


@router.post(
    "",
    response_model=RecipeResponse,
    status_code=status.HTTP_201_CREATED,
)
async def post_recipe(
    recipe: RecipePostRequest,
    db: AsyncSession = Depends(get_db),
):
    return await RecipesService.create_recipe(recipe, db)

@router.delete(
    '/{recipe_id}',
    status_code=status.HTTP_204_NO_CONTENT
)
async def delete_recipe(
    recipe_id: int,
    db: AsyncSession = Depends(get_db)
):
    await RecipesService.delete_recipe(recipe_id, db)

@router.put('/{recipe_id}')
async def update_recipe(
    recipe_id: int,
    recipe: RecipeUpdateRequest,
    db: AsyncSession = Depends(get_db),
):
    return await RecipesService.update_recipe(
        recipe_id,
        recipe,
        db
    )
