from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class FishResponse(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        from_attributes=True,
    )
    id: int
    name: str
    min_protection_length: float | None
    max_protection_length: float | None
    description: str
    appearance: str
    feeding_places: str
    preferences: str
    handling: str
    is_published: bool | None = None
    language: str | None = None
    image: str