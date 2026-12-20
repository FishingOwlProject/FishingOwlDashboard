from typing import TYPE_CHECKING

from sqlalchemy import Boolean, String, Text, CheckConstraint, false
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base
from enums import ExclusiveLanguage
from .associations import fishing_method_rigs

if TYPE_CHECKING:
    from .FishingTechnique import FishingTechnique
    from .FishingRig import FishingRig


class FishingMethod(Base):
    __tablename__ = 'fishing_methods'

    __table_args__ = (
        CheckConstraint(
            "language IN ('pl', 'en')",
            name='ck_fishing_methods_language',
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

    techniques: Mapped[list['FishingTechnique']] = relationship(
        'FishingTechnique',
        back_populates='fishing_method',
        passive_deletes='all',
    )

    rigs: Mapped[list['FishingRig']] = relationship(
        'FishingRig',
        secondary=fishing_method_rigs,
        back_populates='methods',
        passive_deletes=True,
    )