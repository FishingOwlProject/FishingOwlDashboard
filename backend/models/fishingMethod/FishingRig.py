from typing import TYPE_CHECKING

from sqlalchemy.orm import Mapped, relationship

from db import Base
from .associations import fishing_method_rigs, fishing_technique_rigs

if TYPE_CHECKING:
    from .FishingMethod import FishingMethod
    from .FishingTechnique import FishingTechnique
    from .FishingRigTranslation import FishingRigTranslation


class FishingRig(Base):
    __tablename__ = 'fishing_rigs'

    translations: Mapped[list['FishingRigTranslation']] = relationship(
        'FishingRigTranslation',
        back_populates='base_fishing_rig',
        cascade='all, delete-orphan',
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