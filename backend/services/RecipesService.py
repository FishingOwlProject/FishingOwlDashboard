from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from enums import Language
from models.recipe import RecipePlTranslation, RecipeEnTranslation

async def get_all_recipes(
  language: Language,
  db: AsyncSession
):
  translation_table = (
    RecipePlTranslation
    if language == Language.PL
    else RecipeEnTranslation
  )
  
  if not translation_table:
    raise HTTPException(
        status_code=400,
        detail="Unsupported language"
    )

  recipes = await db.scalars(
    select(
      translation_table
    )
  )

  return recipes
