from datetime import date
import string

from pydantic import BaseModel, EmailStr, field_validator


class UserRegisterRequest(BaseModel):
    login: str 
    
    email: EmailStr
    
    password: str 
    
    birthday: date
    
    @field_validator('password')
    def validate_password(cls, value):
        value = str(value)

        if len(value) < 10:
            raise ValueError("Password must have at least 10 characters")

        if not any(c.isupper() for c in value):
            raise ValueError("Password must have at least one uppercase letter")

        if not any(c.islower() for c in value):
            raise ValueError("Password must have at least one lowercase letter")

        if not any(c.isdigit() for c in value):
            raise ValueError("Password must have at least one digit")

        if not any(c in string.punctuation for c in value):
            raise ValueError("Password must have at least one special character")

        return value
