from sqlalchemy import ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base
from models.recipe import Recipe


class RecipeEnTranslation(Base):
  __tablename__ = 'recipes_en_translations'
  
  name: Mapped[str] = mapped_column(
    String,
  )

  content: Mapped[str] = mapped_column(
    Text
  )

  recipe_id: Mapped[int] = mapped_column(
    Integer,
    ForeignKey('recipes.id', ondelete='CASCADE'),
    nullable=False,
    unique=True
  )

  base_recipe: Mapped['Recipe'] = relationship(
    'Recipe',
    back_populates='recipe_en'
  )