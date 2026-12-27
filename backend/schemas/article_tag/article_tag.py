from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field

from enums import ExclusiveLanguage


class ArticleTagCreateRequest(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    language: ExclusiveLanguage


class ArticleTagUpdateRequest(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    language: ExclusiveLanguage


class ArticleTagResponse(BaseModel):
    id: int
    name: str
    language: ExclusiveLanguage
    created_at: datetime
    modified_at: datetime | None

    model_config = ConfigDict(from_attributes=True)