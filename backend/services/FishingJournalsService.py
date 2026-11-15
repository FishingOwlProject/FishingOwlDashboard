from typing import Optional

from fastapi import HTTPException
from sqlalchemy import or_, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from enums import Language
from models.fishingJournal import FishingJournal, JournalCatch
from models.fish import FishPlTranslation
from schemas.fishing_journal import FishingJournalRequest, JournalCatchRequest
from services.FishService import get_translation_table
from utils import get_current_time


async def get_translated_names(
    db: AsyncSession,
    catches: list[JournalCatch],
    language: Language,
) -> dict[int, str]:
    fish_ids = [catch.fish_id for catch in catches if catch.fish_id]
    if not fish_ids:
        return {}

    translation_table = get_translation_table(language)
    translations = await db.scalars(
        select(translation_table).where(translation_table.fish_id.in_(fish_ids))
    )
    return {translation.fish_id: translation.name for translation in translations}


async def serialize_journal(
    db: AsyncSession,
    journal: FishingJournal,
    language: Language,
) -> dict:
    translated_names = await get_translated_names(db, journal.catches, language)
    catches = [
        {
            "id": catch.id,
            "fish_id": catch.fish_id,
            "fish_name": translated_names.get(catch.fish_id, catch.fish_name),
            "count": catch.count,
            "total_length": catch.total_length,
            "weight": catch.weight,
        }
        for catch in journal.catches
    ]
    return {
        "id": journal.id,
        "user_id": journal.user_id,
        "fished_on": journal.fished_on,
        "fishing_spot": journal.fishing_spot,
        "started_at": journal.started_at,
        "ended_at": journal.ended_at,
        "description": journal.description,
        "image_url": journal.image_url,
        "catches": catches,
        "total_catches": sum(catch["count"] for catch in catches),
        "created_at": journal.created_at,
    }


async def build_catches(
    db: AsyncSession,
    catches: list[JournalCatchRequest],
) -> list[JournalCatch]:
    prepared_catches: list[JournalCatch] = []
    for catch in catches:
        if not catch.fish_id and not catch.fish_name:
            raise HTTPException(status_code=400, detail="Fish is required")

        fish_name = catch.fish_name.strip() if catch.fish_name else None
        if catch.fish_id:
            translation = await db.scalar(
                select(FishPlTranslation).where(FishPlTranslation.fish_id == catch.fish_id)
            )
            if not translation:
                raise HTTPException(status_code=404, detail="Fish not found")
            fish_name = translation.name

        prepared_catches.append(
            JournalCatch(
                fish_id=catch.fish_id,
                fish_name=fish_name,
                count=catch.count,
                total_length=catch.total_length,
                weight=catch.weight,
                created_at=get_current_time(),
                modified_at=get_current_time(),
            )
        )
    return prepared_catches


async def apply_journal_data(
    db: AsyncSession,
    journal: FishingJournal,
    data: FishingJournalRequest,
) -> None:
    journal.user_id = data.user_id
    journal.fished_on = data.fished_on
    journal.fishing_spot = data.fishing_spot.strip()
    journal.started_at = data.started_at
    journal.ended_at = data.ended_at
    journal.description = data.description.strip() if data.description else None
    journal.image_url = data.image_url
    journal.catches = await build_catches(db, data.catches)
    journal.modified_at = get_current_time()


async def get_journals(
    language: Language,
    db: AsyncSession,
    mode: str = "all",
    query: Optional[str] = None,
) -> list[dict]:
    statement = select(FishingJournal).options(selectinload(FishingJournal.catches))
    if query and query.strip():
        search = f"%{query.strip()}%"
        if mode == "spot":
            statement = statement.where(FishingJournal.fishing_spot.ilike(search))
        else:
            statement = statement.join(JournalCatch)
            fish_match = JournalCatch.fish_name.ilike(search)
            statement = statement.where(
                fish_match if mode == "fish" else or_(FishingJournal.fishing_spot.ilike(search), fish_match)
            )

    journals = (await db.scalars(
        statement.order_by(FishingJournal.fished_on.desc(), FishingJournal.id.desc())
    )).unique().all()
    return [await serialize_journal(db, journal, language) for journal in journals]


async def get_journal_spots(query: str, db: AsyncSession) -> list[str]:
    statement = select(FishingJournal.fishing_spot).distinct()
    if query.strip():
        statement = statement.where(FishingJournal.fishing_spot.ilike(f"%{query.strip()}%"))
    result = await db.scalars(statement.order_by(FishingJournal.fishing_spot).limit(20))
    return result.all()


async def get_journal(journal_id: int, language: Language, db: AsyncSession) -> dict:
    journal = await db.scalar(
        select(FishingJournal)
        .options(selectinload(FishingJournal.catches))
        .where(FishingJournal.id == journal_id)
    )
    if not journal:
        raise HTTPException(status_code=404, detail="Journal entry not found")
    return await serialize_journal(db, journal, language)


async def create_journal(data: FishingJournalRequest, language: Language, db: AsyncSession) -> dict:
    now = get_current_time()
    journal = FishingJournal(created_at=now, modified_at=now)
    await apply_journal_data(db, journal, data)
    db.add(journal)
    await db.commit()
    return await get_journal(journal.id, language, db)


async def update_journal(
    journal_id: int,
    data: FishingJournalRequest,
    language: Language,
    db: AsyncSession,
) -> dict:
    journal = await db.scalar(
        select(FishingJournal)
        .options(selectinload(FishingJournal.catches))
        .where(FishingJournal.id == journal_id)
    )
    if not journal:
        raise HTTPException(status_code=404, detail="Journal entry not found")

    await apply_journal_data(db, journal, data)
    await db.commit()
    return await get_journal(journal.id, language, db)


async def delete_journal(journal_id: int, db: AsyncSession) -> dict:
    journal = await db.scalar(select(FishingJournal).where(FishingJournal.id == journal_id))
    if not journal:
        raise HTTPException(status_code=404, detail="Journal entry not found")
    await db.delete(journal)
    await db.commit()
    return {"message": "Journal entry deleted"}

