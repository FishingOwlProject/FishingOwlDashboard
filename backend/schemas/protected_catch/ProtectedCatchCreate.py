from pydantic import BaseModel, Field

from enums import ExclusiveLanguage


class ProtectedCatchCreate(BaseModel):
  sectionTitle: str = Field(min_length=8, max_length=128)
  sectionContent: str = Field(min_length=10)
  language: ExclusiveLanguage 
  isPublished: bool