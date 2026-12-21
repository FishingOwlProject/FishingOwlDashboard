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
    from .FishingMethod import FishingMethod


class FishingMethodTranslation(Base):
    __tablename__ = 'fishing_method_translations'

    __table_args__ = (
        UniqueConstraint(
            'fishing_method_id',
            'language',
            name='uq_fishing_method_translation_language',
        ),
        CheckConstraint(
            "language IN ('pl', 'en')",
            name='ck_fishing_method_translations_language',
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

    fishing_method_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey('fishing_methods.id', ondelete='CASCADE'),
        nullable=False,
    )

    base_fishing_method: Mapped['FishingMethod'] = relationship(
        'FishingMethod',
        back_populates='translations',
    )