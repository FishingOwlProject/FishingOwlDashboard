from typing import Optional

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from db import get_db
from enums import Language
from schemas.fishing_journal import FishingJournalRequest
from services import FishingJournalsService


router = APIRouter(prefix="/api/v1/journals", tags=["Fishing journals"])


@router.get("")
async def get_journals(
    language: Language,
    mode: str = Query(default="all", pattern="^(all|fish|spot)$"),
    query: Optional[str] = None,
    db: AsyncSession = Depends(get_db),
):
    return await FishingJournalsService.get_journals(language, db, mode, query)


@router.get("/spots")
async def get_journal_spots(query: str = "", db: AsyncSession = Depends(get_db)):
    return await FishingJournalsService.get_journal_spots(query, db)


@router.get("/{journal_id}")
async def get_journal(journal_id: int, language: Language, db: AsyncSession = Depends(get_db)):
    return await FishingJournalsService.get_journal(journal_id, language, db)


@router.post("")
async def create_journal(
    data: FishingJournalRequest,
    language: Language,
    db: AsyncSession = Depends(get_db),
):
    return await FishingJournalsService.create_journal(data, language, db)


@router.put("/{journal_id}")
async def update_journal(
    journal_id: int,
    data: FishingJournalRequest,
    language: Language,
    db: AsyncSession = Depends(get_db),
):
    return await FishingJournalsService.update_journal(journal_id, data, language, db)


@router.delete("/{journal_id}")
async def delete_journal(journal_id: int, db: AsyncSession = Depends(get_db)):
    return await FishingJournalsService.delete_journal(journal_id, db)

