from datetime import date

from pydantic import BaseModel, EmailStr


class UserResponse(BaseModel):
  login: str
  email: EmailStr
  birthday: date