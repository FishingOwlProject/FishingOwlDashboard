from fastapi import HTTPException, status

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from auth import (
    create_token,
    create_refresh_token,
    verify_token,
    hash_password,
    verify_password,
)

from models.user import User

from schemas.user import UserRegisterRequest, UserLoginRequest
from utils import get_current_time

async def create_user(
    user_request: UserRegisterRequest,
    db: AsyncSession
) -> User:
  async with db.begin():
    now = get_current_time()
    email_exists = await db.scalar(
      select(   
        select(1)
        .select_from(User)
        .where(
          func.lower(User.email) == func.lower(user_request.email)
        )
        .exists()
      )
    )

    if email_exists:
        raise HTTPException(
            status_code=400,
            detail="Email already exists"
        )

    new_user = User(
      email=user_request.email,
      password=hash_password(user_request.password),
      created_at=now,
      modified_at=None
    )

    db.add(new_user)

    new_user = await db.scalar(
       select(
          User
       )
       .where(User.email == user_request.email)
    )

  return new_user


async def login_user(
    user_login_request: UserLoginRequest,
    db: AsyncSession,
) -> dict:
    stmt = select(User).where(
        func.lower(User.email)
        == func.lower(user_login_request.email)
    )

    user = await db.scalar(stmt)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Invalid credentials',
        )

    if not verify_password(
        user_login_request.password,
        user.password,
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Invalid credentials',
        )

    access_token = create_token({
        'user_id': user.id,
        'email': user.email,
    })

    refresh_token = create_refresh_token({
        'user_id': user.id,
    })

    return {
        'access_token': access_token,
        'refresh_token': refresh_token,
        'user': {
            'id': user.id,
            'email': user.email,
        },
    }


async def validate_token(
    token: str,
    db: AsyncSession,
) -> dict:
    payload = verify_token(
        token,
        expected_type='access',
    )

    user = await db.get(
        User,
        payload['user_id'],
    )

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='User not found',
        )

    return {
        'valid': True,
        'user': {
            'id': user.id,
            'email': user.email,
        },
    }


async def refresh_access_token(
    refresh_token: str,
    db: AsyncSession,
) -> dict:
    payload = verify_token(
        refresh_token,
        expected_type='refresh',
    )

    user = await db.get(
        User,
        payload['user_id'],
    )

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='User not found',
        )

    access_token = create_token({
        'user_id': user.id,
        'email': user.email,
    })

    return {
        'access_token': access_token,
        'user': {
            'id': user.id,
            'email': user.email,
        },
    }
