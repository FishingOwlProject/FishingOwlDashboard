from typing import Annotated, TypeVar

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status
from fastapi.exceptions import RequestValidationError
from pydantic import BaseModel, ValidationError
from sqlalchemy.ext.asyncio import AsyncSession

from db import get_db
from enums import ExclusiveLanguage, Language, PublicationStatus
from schemas.fish import (
    FishCreateRequest,
    FishResponse,
    FishTranslationCreateRequest,
    FishUpdateRequest,
)
from services import FishService

from sqlalchemy import func, select
from models import Fish

router = APIRouter(prefix="/api/v1/fish", tags=["Fish"])

Database = Annotated[AsyncSession, Depends(get_db)]
SchemaT = TypeVar("SchemaT", bound=BaseModel)


def _parse_form_json(schema: type[SchemaT], raw: str) -> SchemaT:
    try:
        return schema.model_validate_json(raw)
    except ValidationError as error:
        raise RequestValidationError(error.errors(include_context=False)) from error


@router.get("", response_model=list[FishResponse])
async def get_all_fish(language: Language, publicationStatus: PublicationStatus, db: Database):
    return await FishService.get_all_fish(language, publicationStatus, db)

@router.get("/count")
async def get_fish_count(db: Database):
    result = await db.execute(
        select(func.count()).select_from(Fish)
    )
    return {"count": result.scalar_one()}

@router.get("/search/{queryName}", response_model=list[FishResponse])
async def search_fish(
    queryName: str,
    language: Language,
    publicationStatus: PublicationStatus,
    db: Database,
):
    return await FishService.search_fish(queryName, language, publicationStatus, db)


@router.get("/{id}", response_model=FishResponse)
async def get_fish_by_id_and_language(
    id: int,
    language: ExclusiveLanguage,
    publicationStatus: PublicationStatus,
    db: Database,
):
    fish = await FishService.get_fish_by_id_and_language(id, language, publicationStatus, db)

    if fish is None:
        qualifier = {
            PublicationStatus.PUBLISHED: "published ",
            PublicationStatus.UNPUBLISHED: "unpublished ",
        }.get(publicationStatus, "")
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"There is no {qualifier}fish with id = {id}",
        )

    return fish


@router.post("", response_model=FishResponse, status_code=status.HTTP_201_CREATED)
async def create_fish(
    fish: Annotated[str, Form()],
    image: Annotated[UploadFile, File()],
    db: Database,
):
    data = _parse_form_json(FishCreateRequest, fish)
    return await FishService.create_fish(data, image, db)


@router.post(
    "/{id}/fishTranslation",
    response_model=FishResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_fish_translation(
    id: int, translation: FishTranslationCreateRequest, db: Database
):
    return await FishService.create_fish_translation(id, translation, db)


@router.put("/{id}", response_model=FishResponse)
async def update_fish(
    id: int,
    fish: Annotated[str, Form()],
    db: Database,
    image: Annotated[UploadFile | None, File()] = None,
):
    data = _parse_form_json(FishUpdateRequest, fish)
    return await FishService.update_fish(id, data, image, db)


@router.patch("/{id}/togglePublication", status_code=status.HTTP_204_NO_CONTENT)
async def toggle_fish_publication(id: int, language: ExclusiveLanguage, db: Database):
    await FishService.toggle_fish_publication(id, language, db)


@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_fish(id: int, db: Database):
    await FishService.delete_fish(id, db)


