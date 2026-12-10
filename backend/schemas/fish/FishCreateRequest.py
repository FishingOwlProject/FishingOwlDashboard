from pydantic import BaseModel, ConfigDict, Field
from pydantic.alias_generators import to_camel

from enums import ExclusiveLanguage


class FishCreateRequest(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
    )

    is_published: bool = Field(default=False)
    
    min_protection_length: float | None = Field(default=None, ge=0)
    max_protection_length: float | None = Field(default=None, ge=0)

    name: str = Field(min_length=2, max_length=255)
    description: str = Field(min_length=8)
    appearance: str = Field(min_length=8)
    feeding_places: str = Field(min_length=5)
    preferences: str = Field(min_length=8)
    handling: str = Field(min_length=8)

    language: ExclusiveLanguage
