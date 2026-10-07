from sqlalchemy import Boolean, Integer, Numeric
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base

class Fish(Base):
    __tablename__ = 'fish'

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

    fish_pl: Mapped['FishPlTranslation'] = relationship(
        'FishPlTranslation',
        back_populates='base_fish',
        uselist=False,
        cascade='all, delete-orphan',
    )

    fish_en: Mapped['FishEnTranslation'] = relationship(
        'FishEnTranslation',
        back_populates='base_fish',
        uselist=False,
        cascade='all, delete-orphan',
    )

    records: Mapped[list['CatchRecord']] = relationship(
        'CatchRecord',
        back_populates='fish'
    )

