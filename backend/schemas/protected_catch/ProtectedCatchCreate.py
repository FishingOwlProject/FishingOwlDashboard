from pydantic import BaseModel, Field

from enums import ExclusiveLanguage


class ProtectedCatchCreate(BaseModel):
  section_title: str = Field(min_length=8, max_length=128)
  section_content: str = Field(min_length=10)
  language: ExclusiveLanguage 
  is_published: bool