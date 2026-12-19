from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel

from enums import ExclusiveLanguage

class EcoTipResponse(BaseModel):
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