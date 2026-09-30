from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from enums import Language
from schemas.eco_tip.EcoTipResponse import EcoTipResponse
from services import EcoTipsService
from db import get_db

router = APIRouter(
  prefix='/api/v1/ecoTips',
  tags=['Eco Tips']
)

@router.get(
  '',
  response_model=list[EcoTipResponse],
  status_code=status.HTTP_200_OK
)
async def get_eco_tips(
  language: Language, 
  db: AsyncSession = Depends(get_db)
):
  
  eco_tips = await EcoTipsService.get_all_eco_tips(language, db)

  return [
    EcoTipResponse(
      id=tip.id,
      title=tip.title,
      description=tip.description
    ) for tip in eco_tips
  ]
