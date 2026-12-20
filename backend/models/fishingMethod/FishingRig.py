from typing import TYPE_CHECKING

from sqlalchemy import Boolean, String, Text, CheckConstraint, false
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base
from enums import ExclusiveLanguage
from .associations import fishing_method_rigs, fishing_technique_rigs

if TYPE_CHECKING:
    from .FishingMethod import FishingMethod
    from .FishingTechnique import FishingTechnique


class FishingRig(Base):
    __tablename__ = 'fishing_rigs'

    __table_args__ = (
        CheckConstraint(
            "language IN ('pl', 'en')",
            name='ck_fishing_rigs_language',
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

    methods: Mapped[list['FishingMethod']] = relationship(
        'FishingMethod',
        secondary=fishing_method_rigs,
        back_populates='rigs',
        passive_deletes=True,
    )

    techniques: Mapped[list['FishingTechnique']] = relationship(
        'FishingTechnique',
        secondary=fishing_technique_rigs,
        back_populates='rigs',
        passive_deletes=True,
    )