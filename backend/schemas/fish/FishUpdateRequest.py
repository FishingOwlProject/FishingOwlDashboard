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

    min_protection_length: float = Field(
        ge=0,
    )

    max_protection_length: float = Field(
        ge=0,
    )

    description: str = Field(
        min_length=10,
    )

    appearance: str = Field(
        min_length=10,
    )

    feeding_places: str = Field(
        min_length=10,
    )

    preferences: str = Field(
        min_length=10,
    )

    handling: str = Field(
        min_length=10,
    )

    is_published: bool = Field()

    language: ExclusiveLanguage
