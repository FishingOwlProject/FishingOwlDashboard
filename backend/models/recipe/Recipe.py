from sqlalchemy.orm import Mapped, relationship

from models.recipe import RecipeTranslation
from db import Base


class Recipe(Base):
  __tablename__ = 'recipes'

  recipe_translations: Mapped[list['RecipeTranslation']] = relationship(
    'RecipeTranslation',
    back_populates='base_recipe',
    uselist=True,
    cascade='all, delete-orphan'  
  )
