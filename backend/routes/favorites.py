from fastapi import APIRouter, Depends, Path, Response
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.ext.asyncio import AsyncSession

from db import get_db
from enums import Language
from models.favorite import FavoriteOwner
from services import FavoritesService


router = APIRouter(
    prefix="/api/v1/favorites",
    tags=["Favorites"],
)

bearer = HTTPBearer(auto_error=False)


async def get_current_favorite_owner(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer),
    db: AsyncSession = Depends(get_db),
) -> FavoriteOwner:
    token = credentials.credentials if credentials else ""

    return await FavoritesService.get_owner(
        token=token,
        db=db,
    )


@router.post("/session", status_code=201)
async def create_session(
    response: Response,
    db: AsyncSession = Depends(get_db),
):
    response.headers["Cache-Control"] = "no-store"

    return await FavoritesService.create_session(db=db)


@router.get("")
async def get_favorites(
    response: Response,
    language: Language = Language.PL,
    owner: FavoriteOwner = Depends(get_current_favorite_owner),
    db: AsyncSession = Depends(get_db),
):
    response.headers["Cache-Control"] = "no-store"

    return await FavoritesService.get_favorites(
        language=language,
        owner=owner,
        db=db,
    )


@router.put("/{kind}/{item_id}")
async def add_favorite(
    kind: FavoritesService.FavoriteKind,
    item_id: int = Path(gt=0),
    owner: FavoriteOwner = Depends(get_current_favorite_owner),
    db: AsyncSession = Depends(get_db),
):
    return await FavoritesService.add_favorite(
        kind=kind,
        item_id=item_id,
        owner=owner,
        db=db,
    )


@router.delete("/{kind}/{item_id}")
async def remove_favorite(
    kind: FavoritesService.FavoriteKind,
    item_id: int = Path(gt=0),
    owner: FavoriteOwner = Depends(get_current_favorite_owner),
    db: AsyncSession = Depends(get_db),
):
    return await FavoritesService.remove_favorite(
        kind=kind,
        item_id=item_id,
        owner=owner,
        db=db,
    )