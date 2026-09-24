
from sqlalchemy import Column, ForeignKey, Table

from db import Base


users_roles = Table(
    'users_roles',
    Base.metadata,
    Column(
        'user_id',
        ForeignKey('users.id'),
        primary_key=True,
    ),
    Column(
        'role_id',
        ForeignKey('roles.id'),
        primary_key=True,
    ),
)