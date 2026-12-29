from sqlalchemy import Boolean, ForeignKey, String, Text, UniqueConstraint, false
from sqlalchemy.orm import Mapped, mapped_column

from db import Base
from enums import ExclusiveLanguage


class WaterEtiquette(Base):
    __tablename__ = 'water_etiquette'


class WaterEtiquetteTranslation(Base):
    __tablename__ = 'water_etiquette_translation'
    __table_args__ = (UniqueConstraint('water_etiquette_id', 'language'),)

    water_etiquette_id: Mapped[int] = mapped_column(
        ForeignKey('water_etiquette.id', ondelete='CASCADE'),
        nullable=False,
    )
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    language: Mapped[ExclusiveLanguage] = mapped_column(String(3), nullable=False)
    is_published: Mapped[bool] = mapped_column(
        Boolean, nullable=False, default=False, server_default=false()
    )
