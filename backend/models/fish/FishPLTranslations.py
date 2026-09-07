from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base
from models.fish import Fish


class FishPLTranslations(Base):
    __tablename__ = 'fish_pl_translations'

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
    )

    name: Mapped[str] = mapped_column(
        String(255),
        unique=True,
        nullable=False,
    )

    description: Mapped[str] = mapped_column(
        Text,
        nullable=False,
    )

    appearance: Mapped[str] = mapped_column(
        Text,
        nullable=False,
    )

    feeding_places: Mapped[str] = mapped_column(
        Text,
        nullable=False,
    )

    preferences: Mapped[str] = mapped_column(
        Text,
        nullable=False,
    )

    handling: Mapped[str] = mapped_column(
        Text,
        nullable=False,
    )

    fish_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey('fish.id', ondelete='CASCADE'),
        nullable=False,
        unique=True,
    )

    base_fish: Mapped['Fish'] = relationship(
        'Fish',
        back_populates='fish_pl',
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
    )

    modified_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )
