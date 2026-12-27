from typing import Any

from sqlalchemy import Boolean, String
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base
from enums import ExclusiveLanguage


class Article(Base):
    __tablename__ = "articles"

    title: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    language: Mapped[ExclusiveLanguage] = mapped_column(
        String(3),
        nullable=False,
    )

    is_published: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=False,
        server_default="false",
    )

    content: Mapped[dict[str, Any]] = mapped_column(
        JSONB,
        nullable=False,
    )

    article_tags: Mapped[list["ArticleTagArticle"]] = relationship(
        "ArticleTagArticle",
        back_populates="article",
        cascade="all, delete-orphan",
    )