from sqlalchemy.orm import relationship

from db import Base


class Recipe(Base):
  __tablename__ = 'recipes'

  recipe_en = relationship(
    'RecipeEnTranslation',
    back_populates='base_recipe',
    uselist=False,
    cascade='all, delete-orphan'  
  )

  recipe_pl = relationship(
    'RecipePlTranslation',
    back_populates='base_recipe',
    uselist=False,
    cascade='all, delete-orphan'
  )