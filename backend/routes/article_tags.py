from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from db import get_db
from enums import ExclusiveLanguage

from schemas.article_tag.article_tag import (
    ArticleTagCreateRequest,
    ArticleTagResponse,
    ArticleTagUpdateRequest,
)

from services.ArticleTagsService import (
    create_article_tag,
    delete_article_tag,
    get_article_tags,
    get_article_tag_by_id,
    get_article_tags_by_name,
    update_article_tag,
)


router = APIRouter(
    prefix="/api/v1/articleTags",
    tags=["Article Tags"],
)


@router.get(
    "",
    response_model=list[ArticleTagResponse],
)
async def get_all_article_tags(
    language: ExclusiveLanguage | None = Query(default=None),
    db: AsyncSession = Depends(get_db),
):
    return await get_article_tags(
        db=db,
        language=language,
    )