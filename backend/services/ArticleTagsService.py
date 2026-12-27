from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from enums import ExclusiveLanguage
from models.article import ArticleTag
from schemas.article_tag.article_tag import (
    ArticleTagCreateRequest,
    ArticleTagResponse,
    ArticleTagUpdateRequest,
)

async def get_article_tags(
    db: AsyncSession,
    language: ExclusiveLanguage | None = None,
):
    stmt = select(ArticleTag).order_by(
        ArticleTag.name.asc()
    )

    if language is not None:
        stmt = stmt.where(
            ArticleTag.language == language
        )

    result = await db.execute(stmt)

    return result.scalars().all()


async def get_article_tags_by_name(
    name: str,
    db: AsyncSession,
) -> list[ArticleTagResponse]:

    stmt = (
        select(ArticleTag)
        .where(
            func.lower(ArticleTag.name).like(
                f"%{name.lower()}%"
            )
        )
        .order_by(ArticleTag.name)
    )

    async with db.begin():
        result = await db.execute(stmt)
        tags = result.scalars().all()

        return [
            ArticleTagResponse.model_validate(tag)
            for tag in tags
        ]


async def get_article_tag_by_id(
    id: int,
    db: AsyncSession,
) -> ArticleTagResponse | None:

    async with db.begin():
        tag = await db.get(ArticleTag, id)

        if tag is None:
            return None

        return ArticleTagResponse.model_validate(tag)


async def create_article_tag(
    tag_data: ArticleTagCreateRequest,
    db: AsyncSession,
) -> ArticleTagResponse:

    async with db.begin():
        tag = ArticleTag(
            name=tag_data.name,
            language=tag_data.language,
        )

        db.add(tag)

        await db.flush()
        await db.refresh(tag)

        return ArticleTagResponse.model_validate(tag)


async def update_article_tag(
    id: int,
    tag_data: ArticleTagUpdateRequest,
    db: AsyncSession,
) -> ArticleTagResponse | None:

    async with db.begin():
        tag = await db.get(ArticleTag, id)

        if tag is None:
            return None

        tag.name = tag_data.name
        tag.language = tag_data.language

        await db.flush()
        await db.refresh(tag)

        return ArticleTagResponse.model_validate(tag)


async def delete_article_tag(
    id: int,
    db: AsyncSession,
) -> bool:

    async with db.begin():
        tag = await db.get(ArticleTag, id)

        if tag is None:
            return False

        await db.delete(tag)
        await db.flush()

        return True