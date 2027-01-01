from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from auth import REQUIRE_AUTH
from db import get_db
from enums import Language, PublicationStatus
from schemas.article.article import (
    ArticleCreateRequest,
    ArticleResponse,
    ArticleUpdateRequest,
)
from services.ArticlesService import (
    create_article,
    delete_article,
    get_article_by_id,
    get_articles_by_name,
    get_all_articles,
    update_article,
    update_article_publication,
)


router = APIRouter(
    prefix="/api/v1/articles",
    tags=["Articles"],
)


# Admin reads: login required, drafts included.

@router.get(
    "/admin",
    response_model=list[ArticleResponse],
    dependencies=REQUIRE_AUTH,
)
async def get_admin_articles(
    language: Language,
    publicationStatus: PublicationStatus = PublicationStatus.ALL,
    tags: list[str] | None = Query(default=None),
    db: AsyncSession = Depends(get_db),
):
    return await get_all_articles(
        language=language,
        publication_status=publicationStatus,
        db=db,
        tags=tags,
    )


@router.get(
    "/admin/search/{name}",
    response_model=list[ArticleResponse],
    dependencies=REQUIRE_AUTH,
)
async def search_admin_articles(
    name: str,
    language: Language,
    publicationStatus: PublicationStatus = PublicationStatus.ALL,
    tags: list[str] | None = Query(default=None),
    db: AsyncSession = Depends(get_db),
):
    return await get_articles_by_name(
        name=name,
        language=language,
        publication_status=publicationStatus,
        db=db,
        tags=tags,
    )


@router.get(
    "/admin/{id}",
    response_model=ArticleResponse,
    dependencies=REQUIRE_AUTH,
)
async def get_admin_article(
    id: int,
    language: Language,
    publicationStatus: PublicationStatus = PublicationStatus.ALL,
    tags: list[str] | None = Query(default=None),
    db: AsyncSession = Depends(get_db),
):
    article = await get_article_by_id(
        id=id,
        language=language,
        publication_status=publicationStatus,
        tags=tags,
        db=db,
    )

    if article is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Article not found",
        )

    return article


# Public reads: published content only.

@router.get(
    "",
    response_model=list[ArticleResponse],
)
async def get_articles(
    language: Language,
    tags: list[str] | None = Query(default=None),
    db: AsyncSession = Depends(get_db),
):
    return await get_all_articles(
        language=language,
        publication_status=PublicationStatus.PUBLISHED,
        db=db,
        tags=tags,
    )


@router.get(
    "/search/{name}",
    response_model=list[ArticleResponse],
)
async def search_articles(
    name: str,
    language: Language,
    tags: list[str] | None = Query(default=None),
    db: AsyncSession = Depends(get_db),
):
    return await get_articles_by_name(
        name=name,
        language=language,
        publication_status=PublicationStatus.PUBLISHED,
        db=db,
        tags=tags,
    )


@router.get(
    "/{id}",
    response_model=ArticleResponse,
)
async def get_article(
    id: int,
    language: Language,
    tags: list[str] | None = Query(default=None),
    db: AsyncSession = Depends(get_db),
):
    article = await get_article_by_id(
        id=id,
        language=language,
        publication_status=PublicationStatus.PUBLISHED,
        tags=tags,
        db=db,
    )

    if article is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Article not found",
        )

    return article


# Changes: login required.

@router.post(
    "",
    response_model=ArticleResponse,
    dependencies=REQUIRE_AUTH,
)
async def create_new_article(
    article_data: ArticleCreateRequest,
    db: AsyncSession = Depends(get_db),
):
    return await create_article(
        article_data=article_data,
        db=db,
    )


@router.put(
    "/{id}",
    response_model=ArticleResponse,
    dependencies=REQUIRE_AUTH,
)
async def update_existing_article(
    id: int,
    article_data: ArticleUpdateRequest,
    db: AsyncSession = Depends(get_db),
):
    article = await update_article(
        id=id,
        article_data=article_data,
        db=db,
    )

    if article is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Article not found",
        )

    return article


@router.patch(
    "/{id}/publication",
    response_model=ArticleResponse,
    dependencies=REQUIRE_AUTH,
)
async def update_publicationStatus(
    id: int,
    db: AsyncSession = Depends(get_db),
):
    article = await update_article_publication(
        id=id,
        db=db,
    )

    if article is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Article not found",
        )

    return article


@router.delete(
    "/{id}",
    status_code=status.HTTP_204_NO_CONTENT,
    dependencies=REQUIRE_AUTH,
)
async def remove_article(
    id: int,
    db: AsyncSession = Depends(get_db),
):
    deleted = await delete_article(
        id=id,
        db=db,
    )

    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Article not found",
        )

    return None