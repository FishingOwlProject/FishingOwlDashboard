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
    from .FishingRig import FishingRig


class FishingRigTranslation(Base):
    __tablename__ = 'fishing_rig_translations'

    __table_args__ = (
        UniqueConstraint(
            'fishing_rig_id',
            'language',
            name='uq_fishing_rig_translation_language',
        ),
        CheckConstraint(
            "language IN ('pl', 'en')",
            name='ck_fishing_rig_translations_language',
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

    fishing_rig_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey('fishing_rigs.id', ondelete='CASCADE'),
        nullable=False,
    )

    base_fishing_rig: Mapped['FishingRig'] = relationship(
        'FishingRig',
        back_populates='translations',
    )