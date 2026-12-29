from pydantic import BaseModel, ConfigDict, Field
from pydantic.alias_generators import to_camel

from enums import ExclusiveLanguage


class WaterEtiquetteResponse(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        populate_by_name=True,
        from_attributes=True,
    )

    id: int
    title: str
    description: str
    is_published: bool
    language: ExclusiveLanguage


class WaterEtiquetteTranslationCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    title: str = Field(min_length=2, max_length=255)
    description: str = Field(min_length=2)
    language: ExclusiveLanguage


class WaterEtiquetteUpdateRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    title: str | None = Field(default=None, min_length=2, max_length=255)
    description: str | None = Field(default=None, min_length=2)
    language: ExclusiveLanguage
