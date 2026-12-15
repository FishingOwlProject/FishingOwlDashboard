from fastapi import APIRouter, Depends, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy import String
from schemas import Token
from schemas.user import UserLoginRequest
from schemas.user.UserResponse import UserResponse
from services import UsersService
from schemas.user import UserRegisterRequest

security = HTTPBearer()

from sqlalchemy.ext.asyncio import AsyncSession
from db import get_db

router = APIRouter(
    prefix='/api/v1/users',
    tags=['Users']
)

@router.post(
    '/register',
    status_code=status.HTTP_201_CREATED,
    response_model=UserResponse
)
async def register(
    user_request: UserRegisterRequest,
    db: AsyncSession = Depends(get_db)
):
    new_user = await UsersService.create_user(user_request, db)

    return UserResponse(
        login=new_user.login,
        email=new_user.email,
        birthday=new_user.birthday
    )


@router.post(
    '/login',
    status_code=status.HTTP_200_OK,
)
async def login(
    user: UserLoginRequest,
    db: AsyncSession = Depends(get_db)
):
    token = await UsersService.login_user(user, db)
    
    return token

@router.post(
    '/validateToken',
    status_code=status.HTTP_200_OK,
)
def validate_token(
       credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials
    user = UsersService.validate_token(token)

    return {
        "valid": True,
        "user": user
    }