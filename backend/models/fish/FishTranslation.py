from sqlalchemy import ForeignKey, Integer, String, Text, Boolean, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship
from db import Base
from models.fish import Fish

class FishTranslation(Base):
    __tablename__ = 'fish_translations'
    
    __table_args__ = (
        UniqueConstraint(
            'fish_id',
            'language',
            name='uq_fish_translation_language'
        ),
    )

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True
    )

    name: Mapped[str] = mapped_column(
        String(255),
        nullable=False
    )

    description: Mapped[str] = mapped_column(
        Text,
        nullable=False
    )

    appearance: Mapped[str] = mapped_column(
        Text,
        nullable=False
    )

    feeding_places: Mapped[str] = mapped_column(
        Text,
        nullable=False
    )

    preferences: Mapped[str] = mapped_column(
        Text,
        nullable=False
    )

    handling: Mapped[str] = mapped_column(
        Text,
        nullable=False
    )

    is_published: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False
    )

    language: Mapped[str] = mapped_column(
        String(3),
        nullable=False
    )

    fish_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey('fish.id', ondelete='CASCADE'),
        nullable=False
    )

    base_fish: Mapped['Fish'] = relationship(
        'Fish',
        back_populates='fish_translations'
    )
