from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from enums import Language
from models.ecoTip import EcoTipsEnTranslation, EcoTipsPlTranslation


async def get_all_eco_tips(
  language: Language, 
  db: AsyncSession
) -> list[EcoTipsEnTranslation | EcoTipsPlTranslation]:
  eco_tips_translation = (
    EcoTipsPlTranslation
    if language == Language.PL
    else EcoTipsEnTranslation
  )
  
  if not eco_tips_translation:
    raise HTTPException(
      status_code=400,
      detail="Unsupported language"
    )

  
  eco_tips = await db.scalars(
    select(
      eco_tips_translation
    )
  )

  return eco_tips