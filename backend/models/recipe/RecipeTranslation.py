from sqlalchemy import Boolean, ForeignKey, Integer, String, Text

from db import Base
from enums import ExclusiveLanguage
from models.recipe import Recipe
from sqlalchemy.orm import Mapped, mapped_column, relationship


class RecipeTranslation(Base):
  __tablename__ = 'recipe_translations'

  name: Mapped[str] = mapped_column(
    String,
    nullable=False
  )

  language: Mapped[ExclusiveLanguage] = mapped_column(String(3), nullable=False)

  fish: Mapped[str | None] = mapped_column(Text, nullable=True)
  
  ingredients: Mapped[str | None] = mapped_column(Text, nullable=True)
  
  preparation: Mapped[str | None] = mapped_column(Text, nullable=True)
  
  how_to_use: Mapped[str | None] = mapped_column(Text, nullable=True)
  
  is_published: Mapped[bool] = mapped_column(Boolean, nullable=False)

  recipe_id: Mapped[int] = mapped_column(
    Integer,
    ForeignKey('recipes.id', ondelete='CASCADE'),
    nullable=False,
  )

  base_recipe: Mapped['Recipe'] = relationship(
    'Recipe',
    back_populates='recipe_translations'
  )
