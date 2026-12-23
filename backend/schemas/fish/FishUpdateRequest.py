from pydantic import BaseModel, ConfigDict, Field
from pydantic.alias_generators import to_camel

from enums import ExclusiveLanguage


class FishUpdateRequest(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
    )
    
    name: str = Field(
        min_length=2,
        max_length=255,
    )

    min_protection_length: float | None = Field(
        ge=0,
        default=None
    )

    max_protection_length: float | None  = Field(
        ge=0,
        default=None
    )

    description: str = Field(
        min_length=8,
    )

    appearance: str = Field(
        min_length=8,
    )

    feeding_places: str = Field(
        min_length=5,
    )

    preferences: str = Field(
        min_length=8,
    )

    handling: str = Field(
        min_length=8,
    )

    is_published: bool = Field()

    language: ExclusiveLanguage
