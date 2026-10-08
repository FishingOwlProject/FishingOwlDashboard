from pydantic import BaseModel, Field


class RecipeTranslationCreate(BaseModel):
    name: str = Field(
        min_length=2,
        max_length=255,
    )

    content: str = Field(
        min_length=2,
    )


class RecipePostRequest(BaseModel):
    pl: RecipeTranslationCreate
    en: RecipeTranslationCreate