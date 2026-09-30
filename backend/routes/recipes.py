from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from enums import Language
from schemas.recipe.RecipeResponse import RecipeResponse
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
