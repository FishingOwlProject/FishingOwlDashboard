from pydantic import BaseModel, ConfigDict, Field
from pydantic.alias_generators import to_camel


class ProtectedCatchUpdate(BaseModel):
  model_config = ConfigDict(
    alias_generator=to_camel,
    populate_by_name=True,
  )
  
  section_title: str = Field(min_length=8, max_length=128)
  section_content: str = Field(min_length=10)
  orderNumber: int | None = Field(default=None, ge=0)
  is_published: bool