from pydantic import Field

from schemas.CamelMode import CamelModel
from enums import ExclusiveLanguage


class FishTranslationFields(CamelModel):
    language: ExclusiveLanguage
    name: str = Field(min_length=2, max_length=255)
    family: str = Field(min_length=2, max_length=100)
    habitat_type: str = Field(min_length=2, max_length=255)
    description: str = Field(min_length=8)