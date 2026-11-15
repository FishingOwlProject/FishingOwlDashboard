from datetime import date

from pydantic import BaseModel, Field


class JournalCatchRequest(BaseModel):
    fish_id: int | None = None
    fish_name: str | None = None
    count: int = Field(default=1, ge=1)
    total_length: float | None = Field(default=None, ge=0)
    weight: float | None = Field(default=None, ge=0)


class FishingJournalRequest(BaseModel):
    user_id: int | None = None
    fished_on: date
    fishing_spot: str = Field(min_length=1)
    started_at: str | None = None
    ended_at: str | None = None
    description: str | None = None
    image_url: str | None = None
    catches: list[JournalCatchRequest] = Field(min_length=1)

