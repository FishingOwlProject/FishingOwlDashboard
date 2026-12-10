from sqlalchemy import Integer, Numeric, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from models.fish import FishTranslation

from db import Base


class Fish(Base):
    __tablename__ = 'fish'

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    min_protection_length: Mapped[float] = mapped_column(
        Numeric(5, 2),
        nullable=True
    )

    max_protection_length: Mapped[float | None] = mapped_column(
        Numeric(5, 2),
        nullable=True
    )

    image: Mapped[str] = mapped_column(
        String,
        nullable=False
    )

    fish_translations: Mapped[list['FishTranslation']] = relationship(
        'FishTranslation',
        back_populates='base_fish',
        cascade='all, delete-orphan'
    )