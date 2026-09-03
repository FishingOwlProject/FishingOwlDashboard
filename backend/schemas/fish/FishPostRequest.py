from dataclasses import dataclass
import datetime

from pydantic import BaseModel, Field


@dataclass
class FishPostRequest(BaseModel):
    name: str = Field(
        ..., 
        min_length=3
    )
    min_protection_length: float = Field(
        ..., 
        gt=-1
    )
    max_protection_length: float = Field(
        ..., 
        gt=-1
    )
    is_endangered: bool = Field(...)
    description: str = Field(..., min_length=15)
    appearance: str = Field(..., min_length=15)
    feeding_places: str = Field(..., min_length=15)
    preferences: str = Field(..., min_length=15)
    handling: str = Field(..., min_length=15)

    languague: str
    created_at: datetime.datetime = Field(...)
    modified_at: datetime.datetime