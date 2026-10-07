from typing import Optional

from fastapi import APIRouter, Depends 
from sqlalchemy.ext.asyncio import AsyncSession

from enums import Language
from services import CatchRecordsService
from db import get_db
from schemas.catch_record import CatchRecordRequest


router = APIRouter(
    prefix="/api/v1/records",
    tags=["Records"]
)


@router.get("")
async def get_records(
    language: Language,
    mode: Optional[str] = None,
    query: Optional[str] = None,
    db: AsyncSession = Depends(get_db)
):
    result = await CatchRecordsService.get_records(
        language=language,
        db=db,
        mode=mode,
        query=query
    )

    return result


@router.post("")
async def create_record(
    record: CatchRecordRequest,
    db: AsyncSession = Depends(get_db)
):
    result = await CatchRecordsService.create_record(
        db=db,
        record=record
    )

    return result


@router.delete("/{record_id}")
async def delete_record(
    record_id: int,
    db: AsyncSession = Depends(get_db)
):
   result = await CatchRecordsService.delete_record(
        db=db, 
        record_id=record_id
    )

   return result


@router.put("/{record_id}")
async def update_record(
    record_id: int,
    record_data: CatchRecordRequest,
    db: AsyncSession = Depends(get_db)
):
    result = await CatchRecordsService.update_record(
        record_id=record_id,
        db=db,
        record_data=record_data
    )

    return result
