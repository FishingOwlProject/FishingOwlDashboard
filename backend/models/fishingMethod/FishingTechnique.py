from typing import TYPE_CHECKING

from sqlalchemy import (
    Boolean,
    CheckConstraint,
    ForeignKey,
    Integer,
    String,
    Text,
    false,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base
from enums import ExclusiveLanguage
from .associations import fishing_technique_rigs

if TYPE_CHECKING:
    from .FishingMethod import FishingMethod
    from .FishingRig import FishingRig


class FishingTechnique(Base):
    __tablename__ = 'fishing_techniques'

    __table_args__ = (
        CheckConstraint(
            "language IN ('pl', 'en')",
            name='ck_fishing_techniques_language',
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
        ForeignKey('fishing_methods.id', ondelete='RESTRICT'),
        nullable=False,
    )

    fishing_method: Mapped['FishingMethod'] = relationship(
        'FishingMethod',
        back_populates='techniques',
    )

    rigs: Mapped[list['FishingRig']] = relationship(
        'FishingRig',
        secondary=fishing_technique_rigs,
        back_populates='techniques',
        passive_deletes=True,
    )