from pydantic import BaseModel, ConfigDict, Field

from enums import ExclusiveLanguage


class FishingMethodResponse(BaseModel):
    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True,
    )

    id: int
    title: str
    content: str
    language: ExclusiveLanguage
    is_published: bool = Field(alias='isPublished')