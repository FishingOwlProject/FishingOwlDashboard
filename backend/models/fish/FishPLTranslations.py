from sqlalchemy import Column, DateTime, ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from db import Base


class FishPLTranslations(Base):
    __tablename__ = 'fish_pl_translations'

    id = Column(Integer, primary_key=True)
    name = Column(String, unique=True, nullable=False)
    description = Column(String, nullable=False)
    appearance = Column(String, nullable=False)
    feeding_places = Column(String, nullable=False)
    preferences = Column(String, nullable=False)
    handling = Column(String, nullable=False)

    fish_id = Column(
        Integer, 
        ForeignKey('fish.id'), 
        nullable=False,
        unique=True
    )

    base_fish = relationship(
        'Fish',
        back_populates='fish_pl'
    )


    created_at = Column(DateTime, nullable=False)
    modified_at = Column(DateTime, nullable=True)