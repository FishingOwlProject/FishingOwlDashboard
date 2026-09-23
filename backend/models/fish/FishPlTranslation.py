from sqlalchemy import ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base


class FishPlTranslation(Base):
    __tablename__ = 'fish_pl_translations'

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
