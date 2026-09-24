from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from enums import Language
from models.recipe import RecipePlTranslation, RecipeEnTranslation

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
