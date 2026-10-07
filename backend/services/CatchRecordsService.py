from typing import Optional

from fastapi import HTTPException
from sqlalchemy import or_, select

from models.catchRecord import CatchRecord
from enums import Language

from sqlalchemy.ext.asyncio import AsyncSession

from schemas.catch_record import CatchRecordRequest
from services.FishService import get_translation_table


def serialize_record(
  record: CatchRecord, 
  translated_fish_name: Optional[str]
):
  return {
    "id": record.id,
    "fish_id": record.fish_id,
    "user_id": record.user_id,
    "fish_name": translated_fish_name or record.fish_name,
    "fishing_spot": record.fishing_spot,
    "total_length": record.total_length,
    "fork_length": record.fork_length,
    "weight": record.weight,
    "description": record.description,
    "image_url": record.image_url,
    "created_at": record.created_at,
  }


async def get_records(
  language: Language,
  db: AsyncSession,
  mode: Optional[str] = None,
  query: Optional[str] = None,
):

  translation_table = get_translation_table(language)

  records_query = (
      select(CatchRecord, translation_table.name)
      .outerjoin(
          translation_table,
          CatchRecord.fish_id == translation_table.fish_id
      )
      .order_by(CatchRecord.created_at.desc())
  )

  if query:
      search = f"%{query}%"

      if mode == "spots":
          records_query = records_query.filter(
              CatchRecord.fishing_spot.ilike(search)
          )
      elif mode == "fish":
          records_query = records_query.filter(
              or_(
                  CatchRecord.fish_name.ilike(search),
                  translation_table.name.ilike(search)
              )
          )
      else:
          records_query = records_query.filter(
              or_(
                  CatchRecord.fish_name.ilike(search),
                  translation_table.name.ilike(search),
                  CatchRecord.fishing_spot.ilike(search)
              )
          )
  
  result = await db.scalars(records_query)
  
  results = result.all()

  return [
    serialize_record(record, translated_fish_name)
    for record, translated_fish_name in results
  ]


async def create_record(
  record: CatchRecordRequest,
  db: AsyncSession
):
  if not record.fish_id and not record.fish_name:
      raise HTTPException(
        status_code=400,
        detail="Fish is required"
      )

  fish_name = record.fish_name
  translation_table = get_translation_table(CatchRecordRequest.language)

  if record.fish_id:
      fish_translation = (
        await db.scalar(   
          select(translation_table)
          .filter(
            translation_table.fish_id == record.fish_id
          )
          .first()
        )
      )

      if not fish_translation:
          raise HTTPException(
            status_code=404,
            detail="Fish translation not found"
          )

      fish_name = fish_translation.name


  new_record = CatchRecord(
    fish_id=record.fish_id,
    user_id=record.user_id,
    fish_name=fish_name,
    fishing_spot=record.fishing_spot,
    total_length=record.total_length,
    fork_length=record.fork_length,
    weight=record.weight,
    description=record.description,
    image_url=record.image_url,
  )

  async with db.begin(): 
    db.add(new_record)
    await db.refresh(new_record)

  return serialize_record(new_record, record.fish_name)


async def delete_record(
  record_id: int,
  db: AsyncSession
):
  record = (
      await db.scalar(   
        select(CatchRecord)
        .filter(CatchRecord.id == record_id)
        .first()
      )
  )

  if not record:
    raise HTTPException(
        status_code=404,
        detail="Record not found"
      )

  async with db.begin():
    await db.delete(record)

  return {
    "message": "Record deleted"
  }


async def update_record(
  record_id: int,
  record_data: CatchRecordRequest,
  db: AsyncSession
):

  record = (
    db.scalar(   
      select(CatchRecord)
      .filter(CatchRecord.id == record_id)
      .first()
    )
  )

  if not record:
    raise HTTPException(
        status_code=404,
        detail="Record not found"
    )

  record.fish_id = record_data.fish_id
  record.user_id = record_data.user_id
  record.fish_name = record_data.fish_name
  record.fishing_spot = record_data.fishing_spot
  record.total_length = record_data.total_length
  record.fork_length = record_data.fork_length
  record.weight = record_data.weight
  record.description = record_data.description
  record.image_url = record_data.image_url

  await db.refresh(record)

  return serialize_record(record, record.fish_name)