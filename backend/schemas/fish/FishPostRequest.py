from pydantic import BaseModel, ConfigDict, Field, model_validator
from pydantic.alias_generators import to_camel

from enums import Language


class FishPostRequest(BaseModel):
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

    is_endangered: bool

    description: str = Field(
        min_length=15,
    )

    appearance: str = Field(
        min_length=15,
    )

    feeding_places: str = Field(
        min_length=15,
    )

    preferences: str = Field(
        min_length=15,
    )

    handling: str = Field(
        min_length=15,
    )

    language: Language
