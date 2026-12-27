from datetime import datetime
from typing import Any

from pydantic import BaseModel, ConfigDict, Field, field_validator

from schemas.article_tag.article_tag import ArticleTagResponse
from enums import ExclusiveLanguage

from pydantic.alias_generators import to_camel


class ArticleCreateRequest(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    language: ExclusiveLanguage
    content: dict[str, Any]
    is_published: bool = False
    tags: list[str] = Field(default_factory=list)
    
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
    )


class ArticleUpdateRequest(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    language: ExclusiveLanguage
    content: dict[str, Any]
    tags: list[str] = Field(default_factory=list)
    
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
    )

class ArticlePublicationUpdateRequest(BaseModel):
    is_published: bool

    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
    )


class ArticleResponse(BaseModel):
    id: int
    title: str
    language: ExclusiveLanguage
    content: dict[str, Any]
    is_published: bool
    created_at: datetime
    modified_at: datetime | None
    article_tags: list[ArticleTagResponse] = Field(default_factory=list)

    @field_validator("article_tags", mode="before")
    @classmethod
    def extract_tags(cls, value):
        if value is None:
            return []

        return [association.tag for association in value]

    model_config = ConfigDict(
        from_attributes=True,
        alias_generator=to_camel,
        populate_by_name=True,
    )