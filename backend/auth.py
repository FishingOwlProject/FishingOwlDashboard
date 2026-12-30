import os


from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timezone, timedelta
from jose.exceptions import ExpiredSignatureError
from contextlib import asynccontextmanager

from sqlalchemy.ext.asyncio import AsyncSession

from db import get_db
from models.user import User


SECRET_KEY = os.getenv('SECRET_KEY')
ALGORITHM = 'HS256'

ACCESS_TOKEN_EXPIRE_MINUTES = 120
REFRESH_TOKEN_EXPIRE_HOURS = 8

if not SECRET_KEY:
    raise RuntimeError('SECRET_KEY is not set')

pwd_context = CryptContext(
    schemes=['bcrypt'],
    deprecated='auto',
)

bearer_scheme = HTTPBearer(auto_error=False)


async def get_auth_db():
    async with asynccontextmanager(get_db)() as session:
        yield session



def hash_password(password: str):
    if len(password.encode('utf-8')) > 72:
        raise ValueError('Password too long (bcrypt limit 72 bytes)')

    return pwd_context.hash(password)


def verify_password(password: str, hashed: str):
    return pwd_context.verify(password, hashed)


def create_token(data: dict):
    payload = data.copy()

    now = datetime.now(timezone.utc)

    payload.update({
        'exp': now + timedelta(
            minutes=ACCESS_TOKEN_EXPIRE_MINUTES
        ),
        'iat': now,
        'type': 'access',
    })

    return jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM,
    )


def create_refresh_token(data: dict):
    payload = data.copy()

    now = datetime.now(timezone.utc)

    payload.update({
        'exp': now + timedelta(
            hours=REFRESH_TOKEN_EXPIRE_HOURS
        ),
        'iat': now,
        'type': 'refresh',
    })

    return jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM,
    )


def verify_token(
    token: str,
    expected_type: str = 'access',
) -> dict:
    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM],
            options={
                'verify_exp': True,
                'require_exp': True,
            },
        )

        if payload.get('type') != expected_type:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail='Invalid token type',
            )

        user_id = payload.get('user_id')

        if type(user_id) is not int or user_id <= 0:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail='Invalid token payload',
            )

        expiration = payload.get('exp')

        if (
            type(expiration) is not int
            or expiration <= datetime.now(timezone.utc).timestamp()
        ):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail='Token expired',
            )

        return payload

    except ExpiredSignatureError as error:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Token expired',
        ) from error

    except (JWTError, TypeError, ValueError) as error:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Invalid token',
        ) from error


async def get_current_user_optional(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
    db: AsyncSession = Depends(get_auth_db),  # changed
):
    if not credentials:
        return None

    payload = verify_token(
        credentials.credentials,
        expected_type='access',
    )

    user = await db.get(User, payload['user_id'])

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='User not found',
        )

    return user


async def get_current_user(
    current_user: User | None = Depends(
        get_current_user_optional
    ),
):
    if current_user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Authentication required',
        )

    return current_user


REQUIRE_AUTH = [Depends(get_current_user)]
