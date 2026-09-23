from fastapi import APIRouter, Depends
from schemas.user import UserLoginRequest
from schemas.user.UserResponse import UserResponse
from services import UsersService
from schemas.user import UserRegisterRequest
from auth import (
    verify_password,
    create_token
)

from sqlalchemy.ext.asyncio import AsyncSession
from db import get_db

router = APIRouter(
    prefix='/api/v1/users',
    tags=['Users']
)

@router.post(
    '/register',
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


# @router.post('/login')
# def login(
#     user: UserLoginRequest,
#     db: AsyncSession = Depends(get_db)
# ):
#     resu;t = await UsersService.login_user()
#     existing = (
#         db.query(User)
#         .filter(User.login == user.login)
#         .first()
#     )

#     if not existing:
#         raise HTTPException(
#             status_code=401,
#             detail='Invalid credentials'
#         )

#     if not verify_password(
#         user.password,
#         existing.password
#     ):
#         raise HTTPException(
#             status_code=401,
#             detail='Invalid credentials'
#         )

#     token = create_token({
#         'user_id': existing.id,
#         'role': existing.role.name
#     })

#     return {
#         'access_token': token,
#         'token_type': 'bearer'
#     }
