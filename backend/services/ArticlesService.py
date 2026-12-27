from sqlalchemy import delete, func, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from enums import ExclusiveLanguage
from enums import Language, PublicationStatus
from models.article import Article, ArticleTagArticle, ArticleTag
from schemas.article.article import (
    ArticleCreateRequest,
    ArticleResponse,
    ArticleUpdateRequest,
)

from sqlalchemy.dialects.postgresql import insert

def apply_article_filters(
    stmt,
    language: Language,
    publication_status: PublicationStatus,
    tags: list[str] | None = None,
):
    if language != Language.ALL:
        stmt = stmt.where(
            Article.language == language.value
        )

    if publication_status != PublicationStatus.ALL:
        stmt = stmt.filter(
            Article.is_published == (
                publication_status == PublicationStatus.PUBLISHED
            )
        )

    elif publication_status == PublicationStatus.UNPUBLISHED:
        stmt = stmt.where(Article.is_published.is_(False))

    normalized_tags = [
        tag.strip().lower()
        for tag in (tags or [])
        if tag.strip()
    ]

    if normalized_tags:
        stmt = stmt.where(
            Article.article_tags.any(
                ArticleTagArticle.tag.has(
                    func.lower(ArticleTag.name).in_(normalized_tags)
                )
            )
        )

    return stmt


def article_with_tags():
    return selectinload(
        Article.article_tags
    ).selectinload(
        ArticleTagArticle.tag
    )


async def get_or_create_article_tags(
    tag_names: list[str],
    language: ExclusiveLanguage,
    db: AsyncSession,
) -> list[ArticleTag]:

    normalized_names = list(dict.fromkeys(
        name.strip().lower()
        for name in tag_names
        if name.strip()
    ))

    if not normalized_names:
        return []

    stmt = (
        insert(ArticleTag)
        .values([
            {
                "name": name,
                "language": language,
            }
            for name in normalized_names
        ])
        .on_conflict_do_nothing(
            constraint="uq_article_tags_name_language"
        )
    )

    await db.execute(stmt)

    result = await db.execute(
        select(ArticleTag).where(
            ArticleTag.language == language,
            ArticleTag.name.in_(normalized_names),
        )
    )

    return list(result.scalars().all())


async def get_all_articles(
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
    tags: list[str] | None = None,
) -> list[ArticleResponse]:

    stmt = select(Article).options(article_with_tags())

    stmt = apply_article_filters(
        stmt,
        language,
        publication_status,
        tags,
    )

    stmt = stmt.order_by(Article.id.desc(), Article.created_at.desc())

    result = await db.execute(stmt)
    articles = result.scalars().all()

    return [
        ArticleResponse.model_validate(article)
        for article in articles
    ]


async def get_articles_by_name(
    name: str,
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
    tags: list[str] | None = None,
) -> list[ArticleResponse]:

    stmt = (
        select(Article)
        .options(article_with_tags())
        .where(
            func.lower(Article.title).like(f"%{name.lower()}%")
        )
    )

    stmt = apply_article_filters(
        stmt,
        language,
        publication_status,
        tags,
    )

    stmt = stmt.order_by(Article.created_at.desc())

    result = await db.execute(stmt)
    articles = result.scalars().all()

    return [
        ArticleResponse.model_validate(article)
        for article in articles
    ]


async def get_article_by_id(
    id: int,
    language: Language,
    publication_status: PublicationStatus,
    db: AsyncSession,
    tags: list[str] | None = None,
) -> ArticleResponse | None:

    stmt = (
        select(Article)
        .options(article_with_tags())
        .where(Article.id == id)
    )

    stmt = apply_article_filters(
        stmt,
        language,
        publication_status,
        tags,
    )

    result = await db.execute(stmt)
    article = result.scalar_one_or_none()

    if article is None:
        return None

    return ArticleResponse.model_validate(article)


async def create_article(
    article_data: ArticleCreateRequest,
    db: AsyncSession,
) -> ArticleResponse:

    async with db.begin():

        tags = await get_or_create_article_tags(
            tag_names=article_data.tags,
            language=article_data.language,
            db=db,
        )

        article = Article(
            title=article_data.title,
            language=article_data.language,
            content=article_data.content,
            is_published=article_data.is_published,
        )

        db.add(article)
        await db.flush()

        for tag in tags:
            db.add(
                ArticleTagArticle(
                    article_id=article.id,
                    tag_id=tag.id,
                )
            )

        await db.flush()

        stmt = select(Article).options(
            article_with_tags()
        ).where(
            Article.id == article.id
        )

        result = await db.execute(stmt)
        article = result.scalar_one()

        return ArticleResponse.model_validate(article)


async def update_article(
    id: int,
    article_data: ArticleUpdateRequest,
    db: AsyncSession,
) -> ArticleResponse | None:

    async with db.begin():

        article = await db.get(Article, id)

        if article is None:
            return None

        tags = await get_or_create_article_tags(
            tag_names=article_data.tags,
            language=article_data.language,
            db=db,
        )

        article.title = article_data.title
        article.language = article_data.language
        article.content = article_data.content

        await db.execute(
            delete(ArticleTagArticle).where(
                ArticleTagArticle.article_id == id
            )
        )

        for tag in tags:
            db.add(
                ArticleTagArticle(
                    article_id=id,
                    tag_id=tag.id,
                )
            )

        await db.flush()

        stmt = (
            select(Article)
            .options(article_with_tags())
            .where(Article.id == id)
            .execution_options(populate_existing=True)
        )

        result = await db.execute(stmt)
        article = result.scalar_one()

        return ArticleResponse.model_validate(article)


async def update_article_publication(
    id: int,
    db: AsyncSession,
) -> ArticleResponse | None:

    async with db.begin():
        article = await db.get(Article, id)

        if article is None:
            return None

        article.is_published = not article.is_published

        await db.flush()

        stmt = select(Article).options(
            article_with_tags()
        ).where(
            Article.id == id
        )

        result = await db.execute(stmt)
        article = result.scalar_one()

        return ArticleResponse.model_validate(article)


async def delete_article(
    id: int,
    db: AsyncSession,
) -> bool:

    async with db.begin():
        article = await db.get(Article, id)

        if article is None:
            return False

        await db.delete(article)
        await db.flush()

        return True
