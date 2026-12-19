from typing import TYPE_CHECKING

from sqlalchemy.orm import Mapped, relationship

from db import Base

if TYPE_CHECKING:
    from .EcoTipTranslation import EcoTipTranslation


class EcoTip(Base):
    __tablename__ = 'eco_tips'

    eco_tip_translations: Mapped[list['EcoTipTranslation']] = relationship(
        'EcoTipTranslation',
        back_populates='base_eco_tip',
        uselist=True,
        cascade='all, delete-orphan'
    )