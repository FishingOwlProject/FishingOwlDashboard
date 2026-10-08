from pydantic import BaseModel


class RecipeTranslationUpdate(BaseModel):
    name: str | None = None
    content: str | None = None


class RecipeUpdateRequest(BaseModel):
    pl: RecipeTranslationUpdate | None = None
    en: RecipeTranslationUpdate | None = None