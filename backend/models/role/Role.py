from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base
from models.user import User
from models.user.users_roles import users_roles

class Role(Base):
    __tablename__ = 'roles'

    name: Mapped[str] = mapped_column(
        String,
        unique=True,
    )

    users: Mapped[list['User']] = relationship(
        'User',
        secondary=users_roles,
        back_populates='roles',
    )
