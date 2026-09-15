from datetime import datetime

from sqlalchemy import Boolean, DateTime, Integer, Numeric
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base


class Fish(Base):
    __tablename__ = "fish"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    min_protection_length: Mapped[float] = mapped_column(
        Numeric(5, 2),
        nullable=False
    )

    max_protection_length: Mapped[float] = mapped_column(
        Numeric(5, 2),
        nullable=False
    )

    is_endangered: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False
    )

    modified_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True
    )

    fish_pl = relationship(
        "FishPLTranslations",
        back_populates="base_fish",
        uselist=False,
        cascade="all, delete-orphan",
    )

    fish_en = relationship(
        "FishENTranslations",
        back_populates="base_fish",
        uselist=False,
        cascade="all, delete-orphan",
    )

