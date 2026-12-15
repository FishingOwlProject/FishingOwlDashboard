from pydantic import BaseModel, Field


class RecipeTranslationCreate(BaseModel):
    name: str = Field(
        min_length=2,
        max_length=255,
    )

    fish: str | None = None
    ingredients: str | None = None
    preparation: str | None = None
    how_to_use: str | None = None
    content: str | None = Field(default=None, min_length=2)


class RecipePostRequest(BaseModel):
    pl: RecipeTranslationCreate
    en: RecipeTranslationCreate