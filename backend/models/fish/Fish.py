from sqlalchemy import Boolean, Column, DateTime, Float, Integer
from sqlalchemy.orm import relationship

from db import Base


class Fish(Base):
    __tablename__ = 'fish'

    id = Column(Integer, primary_key=True)
    min_protection_length = Column(Float, nullable=False)
    max_protection_length = Column(Float, nullable=False)
    is_endangered = Column(Boolean)

    fish_pl = relationship(
        'FishPLTranslations',
        back_populates='base_fish',
        uselist=False
    )

    fish_en = relationship(
        'FishENTranslations',
        back_populates='base_fish',
        uselist=False
    )

    created_at = Column(DateTime, nullable=False)
    modified_at = Column(DateTime, nullable=True)
