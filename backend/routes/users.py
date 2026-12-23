from fastapi import APIRouter, Depends, status, Cookie, HTTPException, Response
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.ext.asyncio import AsyncSession

from auth import REFRESH_TOKEN_EXPIRE_HOURS
from db import get_db
from schemas.user import UserLoginRequest, UserRegisterRequest
from schemas.user.UserResponse import UserResponse
from services import UsersService


security = HTTPBearer(auto_error=False)

router = APIRouter(
    prefix='/api/v1/users',
    tags=['Users']
)

REFRESH_COOKIE_NAME = 'refresh_token'
REFRESH_COOKIE_PATH = '/api/v1/users'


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
    response: Response,
    db: AsyncSession = Depends(get_db)
):
    result = await UsersService.login_user(user, db)

    response.set_cookie(
        key=REFRESH_COOKIE_NAME,
        value=result['refresh_token'],
        httponly=True,
        secure=False,
        samesite='strict',
        max_age=REFRESH_TOKEN_EXPIRE_HOURS * 3600,
        path=REFRESH_COOKIE_PATH,
    )

    response.headers['Cache-Control'] = 'no-store'

    return {
        'access_token': result['access_token'],
        'user': result['user'],
    }


@router.post(
    '/validateToken',
    status_code=status.HTTP_200_OK,
)
async def validate_token(
    credentials: HTTPAuthorizationCredentials | None = Depends(
        security
    ),
    db: AsyncSession = Depends(get_db),
):
    if not credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Access token required',
        )

    return await UsersService.validate_token(
        credentials.credentials,
        db,
    )


@router.post(
    '/refreshToken',
    status_code=status.HTTP_200_OK,
)
async def refresh_token(
    response: Response,
    refresh_token: str | None = Cookie(default=None),
    db: AsyncSession = Depends(get_db),
):
    if not refresh_token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Refresh token required',
        )

    result = await UsersService.refresh_access_token(
        refresh_token,
        db,
    )

    response.headers['Cache-Control'] = 'no-store'

    return {
        'access_token': result['access_token'],
        'user': result['user'],
    }


@router.post(
    '/logout',
    status_code=status.HTTP_200_OK,
)
async def logout(
    response: Response,
):
    response.delete_cookie(
        key=REFRESH_COOKIE_NAME,
        path=REFRESH_COOKIE_PATH,
        httponly=True,
        secure=False,
        samesite='strict',
    )

    return {
        'message': 'Logged out successfully',
    }