from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class ProtectedCatchResponse(BaseModel):
  model_config = ConfigDict(
    alias_generator=to_camel,
    populate_by_name=True,
  )
  id: int
  section_title: str
  section_content: str
  language: str
  is_published: bool
  orderNumber: int