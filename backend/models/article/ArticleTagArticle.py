
from sqlalchemy import ForeignKey, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base


class ArticleTagArticle(Base):
    __tablename__ = "article_tag_articles"

    article_id: Mapped[int] = mapped_column(
        ForeignKey("articles.id", ondelete="CASCADE"),
        nullable=False,
    )

    tag_id: Mapped[int] = mapped_column(
        ForeignKey("article_tags.id", ondelete="CASCADE"),
        nullable=False,
    )

    article: Mapped["Article"] = relationship(
        "Article",
        back_populates="article_tags",
    )

    tag: Mapped["ArticleTag"] = relationship(
        "ArticleTag",
        back_populates="article_tags",
    )

    __table_args__ = (
        UniqueConstraint(
            "article_id",
            "tag_id",
            name="uq_article_tag",
        ),
    )
