from sqlalchemy import ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column

from db import Base


class FavoriteOwner(Base):
    """Właściciel ulubionych z możliwością powiązania z kontem."""

    __tablename__ = "favorite_owners"

    token_hash: Mapped[str] = mapped_column(
        String(64),
        unique=True,
    )

    user_id: Mapped[int | None] = mapped_column(
        ForeignKey("users.id"),
        nullable=True,
    )