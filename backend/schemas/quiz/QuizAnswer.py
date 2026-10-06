from pydantic import BaseModel


class QuizAnswer(BaseModel):
  question_id: int
  option_id: int
