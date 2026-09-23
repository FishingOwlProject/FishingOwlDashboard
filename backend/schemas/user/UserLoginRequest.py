from pydantic import BaseModel

class UserLoginRequest(BaseModel):
    login_or_email: str
    password: str
