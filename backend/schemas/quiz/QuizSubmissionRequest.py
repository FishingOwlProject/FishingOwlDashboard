from pydantic import BaseModel, Field

from schemas.quiz import QuizAnswer


class QuizSubmissionRequest(BaseModel):
  answers: list[QuizAnswer] = Field(min_length=1)
