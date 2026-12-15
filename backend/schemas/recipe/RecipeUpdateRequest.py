from pydantic import BaseModel


class RecipeTranslationUpdate(BaseModel):
    name: str | None = None
    content: str | None = None
    fish: str | None = None
    ingredients: str | None = None
    preparation: str | None = None
    how_to_use: str | None = None


class RecipeUpdateRequest(BaseModel):
    pl: RecipeTranslationUpdate | None = None
    en: RecipeTranslationUpdate | None = None