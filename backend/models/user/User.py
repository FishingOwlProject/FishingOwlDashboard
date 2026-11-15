from datetime import date

from sqlalchemy import Date, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base
from models.role import Role
from models.user.users_roles import users_roles


class User(Base):
    __tablename__ = 'users'

    login: Mapped[str] = mapped_column(
        String,
        unique=True,
    )

    email: Mapped[str] = mapped_column(
        String,
        unique=True,
    )

    password: Mapped[str] = mapped_column(
        String,
    )

    birthday: Mapped[date] = mapped_column(
        Date,
    )

    roles: Mapped[list['Role']] = relationship(
        'Role',
        secondary=users_roles,
        back_populates='users',
    )

    records: Mapped[list['CatchRecord']] = relationship(
        "CatchRecord",
        back_populates="user",
    )

    journals: Mapped[list['FishingJournal']] = relationship(
        "FishingJournal",
        back_populates="user",
    )
