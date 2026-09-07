from pydantic import BaseModel


class FishPostResponse(BaseModel):
    name: str
    min_protection_length: float
    max_protection_length: float
    is_endangered: bool
    description: str
    appearance: str
    feeding_places: str
    preferences: str
    handling: str