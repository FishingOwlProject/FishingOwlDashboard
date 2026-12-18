from pydantic import BaseModel, ConfigDict, Field

from enums import ExclusiveLanguage


class EcoTipUpdateRequest(BaseModel):
    model_config = ConfigDict(
        str_strip_whitespace=True,
    )

    title: str | None = Field(
        default=None,
        min_length=2,
        max_length=255,
    )

    description: str | None = Field(
        default=None,
        min_length=2,
    )

    language: ExclusiveLanguage