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

  fish: Mapped[str | None] = mapped_column(Text, nullable=True)
  ingredients: Mapped[str | None] = mapped_column(Text, nullable=True)
  preparation: Mapped[str | None] = mapped_column(Text, nullable=True)
  how_to_use: Mapped[str | None] = mapped_column(Text, nullable=True)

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