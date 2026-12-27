
from typing import Literal

from pydantic import BaseModel, Field


EducationLevelValue = Literal["beginner", "advanced"]


class EducationQuizOptionInput(BaseModel):
    content_pl: str = Field(min_length=1)
    content_en: str = Field(min_length=1)
    is_correct: bool


class EducationQuizQuestionInput(BaseModel):
    content_pl: str = Field(min_length=1)
    content_en: str = Field(min_length=1)
    options: list[EducationQuizOptionInput] = Field(min_length=2)


class EducationQuizInput(BaseModel):
    title_pl: str = Field(min_length=1, max_length=255)
    description_pl: str = Field(min_length=1)

    title_en: str = Field(min_length=1, max_length=255)
    description_en: str = Field(min_length=1)

    levels: list[EducationLevelValue] = Field(min_length=1)

    passing_score: int = Field(ge=0, le=100)

    questions: list[EducationQuizQuestionInput] = Field(min_length=1)
