from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from enums import Language
from models.ecoTip import EcoTipsEnTranslation, EcoTipsPlTranslation


async def get_all_eco_tips(
  language: Language, 
  db: AsyncSession
):
  translation_table = (
    EcoTipsPlTranslation
    if language == Language.PL
    else EcoTipsEnTranslation
  )
  
  if not translation_table:
    raise HTTPException(
        status_code=400,
        detail="Unsupported language"
    )

  
  eco_tips = await db.scalars(
    select(
      translation_table
    )
  )

  return eco_tips