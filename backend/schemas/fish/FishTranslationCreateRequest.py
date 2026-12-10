from pydantic import BaseModel, Field

from enums import ExclusiveLanguage

class FishTranslationCreateRequest(BaseModel):
  name: str = Field(min_length=2, max_length=255)
  description: str = Field(min_length=10)
  appearance: str = Field(min_length=10)
  feeding_places: str = Field(min_length=10)
  preferences: str = Field(min_length=10)
  handling: str = Field(min_length=10)
  is_published: bool = Field()

  language: ExclusiveLanguage