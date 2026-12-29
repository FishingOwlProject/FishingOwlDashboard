from typing import TYPE_CHECKING

from sqlalchemy import (
    Boolean,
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
    from .EcoTip import EcoTip


class EcoTipTranslation(Base):
    __tablename__ = 'eco_tip_translations'

    __table_args__ = (
        UniqueConstraint(
            'eco_tip_id',
            'language',
            name='uq_eco_tip_translation_language',
        ),
    )

    title: Mapped[str] = mapped_column(
        String,
        nullable=False,
    )

    description: Mapped[str] = mapped_column(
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

    eco_tip_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey('eco_tips.id', ondelete='CASCADE'),
        nullable=False,
    )

    base_eco_tip: Mapped['EcoTip'] = relationship(
        'EcoTip',
        back_populates='eco_tip_translations',
    )