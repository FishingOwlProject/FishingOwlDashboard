from sqlalchemy import String, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base
from enums import ExclusiveLanguage


class ArticleTag(Base):
    __tablename__ = "article_tags"

    name: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
    )

    language: Mapped[ExclusiveLanguage] = mapped_column(
        String(3),
        nullable=False,
    )

    article_tags: Mapped[list["ArticleTagArticle"]] = relationship(
        "ArticleTagArticle",
        back_populates="tag",
        cascade="all, delete-orphan",
    )

    __table_args__ = (
        UniqueConstraint(
            "name",
            "language",
            name="uq_article_tags_name_language",
        ),
    )