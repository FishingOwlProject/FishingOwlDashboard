from typing import TYPE_CHECKING

from sqlalchemy import (
    Boolean,
    CheckConstraint,
    ForeignKey,
    Integer,
    String,
    Text,
    UniqueConstraint,
    false,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base
from enums import ExclusiveLanguage

if TYPE_CHECKING:
    from .FishingTechnique import FishingTechnique


class FishingTechniqueTranslation(Base):
    __tablename__ = 'fishing_technique_translations'

    __table_args__ = (
        UniqueConstraint(
            'fishing_technique_id',
            'language',
            name='uq_fishing_technique_translation_language',
        ),
        CheckConstraint(
            "language IN ('pl', 'en')",
            name='ck_fishing_technique_translations_language',
        ),
    )

    title: Mapped[str] = mapped_column(
        String,
        nullable=False,
    )

    content: Mapped[str] = mapped_column(
        Text,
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
        server_default=false(),
    )

    fishing_technique_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey('fishing_techniques.id', ondelete='CASCADE'),
        nullable=False,
    )

    base_fishing_technique: Mapped['FishingTechnique'] = relationship(
        'FishingTechnique',
        back_populates='translations',
    )