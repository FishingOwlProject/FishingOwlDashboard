from fastapi import HTTPException

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from auth import create_token, get_current_user, hash_password, verify_password

from models.user import User

from schemas import Token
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
  db: AsyncSession
) -> str:
  stmt = (
    select(User)
    .filter(
      (func.lower(User.email)) == (func.lower(user_login_request.email))
    )
  )

  user = await db.scalar(stmt)

  if not user:
    raise HTTPException(
      status_code=401,
      detail='Invalid credentials'
    )

  if not verify_password(
    user_login_request.password,
    user.password
  ):
    raise HTTPException(
      status_code=401,
      detail='Invalid credentials'
    )

  token = create_token({
    'user_id': user.id,
    'email': user.email
  })

  print(token)
  
  return token


def validate_token(user: Token):
  verified_user = get_current_user(user)
  print('\n\n\n\n')
  print(verified_user)

  return verified_user
