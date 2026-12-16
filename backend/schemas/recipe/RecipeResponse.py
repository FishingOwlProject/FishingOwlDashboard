from pydantic import BaseModel, ConfigDict, Field
from pydantic.alias_generators import to_camel

from enums import ExclusiveLanguage


class RecipeResponse(BaseModel):
  model_config = ConfigDict(
    alias_generator=to_camel,
    populate_by_name=True,
    from_attributes=True,
  )

  id: int
  name: str
  fish: str | None = None
  ingredients: str | None = None
  preparation: str | None = None
  how_to_use: str | None = Field(default=None, alias="how_to_use")
  is_published: bool
  language: ExclusiveLanguage