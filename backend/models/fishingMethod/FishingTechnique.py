from typing import TYPE_CHECKING

from sqlalchemy import ForeignKey, Integer
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base
from .associations import fishing_technique_rigs

if TYPE_CHECKING:
    from .FishingMethod import FishingMethod
    from .FishingTechniqueTranslation import FishingTechniqueTranslation
    from .FishingRig import FishingRig


class FishingTechnique(Base):
    __tablename__ = 'fishing_techniques'

    fishing_method_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey('fishing_methods.id', ondelete='RESTRICT'),
        nullable=False,
    )

    translations: Mapped[list['FishingTechniqueTranslation']] = relationship(
        'FishingTechniqueTranslation',
        back_populates='base_fishing_technique',
        cascade='all, delete-orphan',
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