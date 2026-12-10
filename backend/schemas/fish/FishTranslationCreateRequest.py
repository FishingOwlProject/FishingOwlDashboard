from pydantic import BaseModel, Field

from enums import ExclusiveLanguage

class FishTranslationCreateRequest(BaseModel):
  name: str = Field(min_length=2, max_length=255)
  description: str = Field(min_length=8)
  appearance: str = Field(min_length=8)
  feeding_places: str = Field(min_length=5)
  preferences: str = Field(min_length=8)
  handling: str = Field(min_length=8)
  is_published: bool = Field()

  language: ExclusiveLanguage