from typing import TYPE_CHECKING

from sqlalchemy.orm import Mapped, relationship

from db import Base
from .associations import fishing_method_rigs

if TYPE_CHECKING:
    from .FishingMethodTranslation import FishingMethodTranslation
    from .FishingTechnique import FishingTechnique
    from .FishingRig import FishingRig


class FishingMethod(Base):
    __tablename__ = 'fishing_methods'

    translations: Mapped[list['FishingMethodTranslation']] = relationship(
        'FishingMethodTranslation',
        back_populates='base_fishing_method',
        cascade='all, delete-orphan',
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