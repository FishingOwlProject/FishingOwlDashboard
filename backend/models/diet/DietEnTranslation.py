from sqlalchemy import ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base


class DietEnTranslation(Base):
  __tablename__ = 'diets_en_translations'

  name: Mapped[str] = mapped_column(String)

  diet_id: Mapped[int] = mapped_column(
    Integer,
    ForeignKey('diets.id', ondelete='CASCADE'),
    nullable=False,
    unique=True
  )

  base_diet: Mapped['Diet'] = relationship(
    'Diet',
    back_populates='diet_en'
  )
