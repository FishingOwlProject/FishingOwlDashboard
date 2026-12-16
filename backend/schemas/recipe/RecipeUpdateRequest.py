from pydantic import BaseModel

from enums import ExclusiveLanguage


class RecipeUpdateRequest(BaseModel):
    name: str | None = None
    content: str | None = None
    fish: str | None = None
    ingredients: str | None = None
    preparation: str | None = None
    how_to_use: str | None = None
    language: ExclusiveLanguage
