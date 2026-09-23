from fastapi import HTTPException

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from auth import hash_password

from models.role import Role
from models.user import User

from schemas.user import UserRegisterRequest, UserLoginRequest

async def create_user(
    user_request: UserRegisterRequest,
    db: AsyncSession
):
  async with db.begin():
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

    default_role = await db.scalar(
      select(
        Role
      )
      .filter(Role.name == 'user')
    )

    if not default_role:
        raise HTTPException(
            status_code=500,
            detail="Default role not found in database"
        )

    new_user = User(
      login=user_request.login,
      email=user_request.email,
      password=hash_password(user_request.password),
      birthday=user_request.birthday,
    )

    role = Role(
       name='user'
    )

    new_user.roles.append(role)

    db.add(new_user)

    new_user = await db.scalar(
       select(
          User
       )
       .where(User.email == user_request.email)
    )

  return new_user


# async def login_user(
#   user_login_request: UserLoginRequest,
#   db: AsyncSession
# ):
#   user_exists = 

    # if not existing:
    #     raise HTTPException(
    #         status_code=401,
    #         detail='Invalid credentials'
    #     )

    # if not verify_password(
    #     user.password,
    #     existing.password
    # ):
    #     raise HTTPException(
    #         status_code=401,
    #         detail='Invalid credentials'
    #     )

    # token = create_token({
    #     'user_id': existing.id,
    #     'role': existing.role.name
    # })