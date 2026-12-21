from pydantic import BaseModel, ConfigDict, Field

from enums import ExclusiveLanguage


class FishingTranslationCreate(BaseModel):
    model_config = ConfigDict(
        str_strip_whitespace=True,
        extra='forbid',
    )

    title: str = Field(min_length=1)
    content: str = Field(min_length=1)
    language: ExclusiveLanguage