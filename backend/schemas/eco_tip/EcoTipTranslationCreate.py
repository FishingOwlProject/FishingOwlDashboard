from pydantic import BaseModel, ConfigDict, Field

from enums import ExclusiveLanguage


class EcoTipTranslationCreate(BaseModel):
    model_config = ConfigDict(
        str_strip_whitespace=True,
    )

    title: str = Field(
        min_length=2,
        max_length=255,
    )

    description: str = Field(
        min_length=2,
    )

    language: ExclusiveLanguage