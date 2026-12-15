from datetime import date

from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column

from db import Base


class User(Base):
    __tablename__ = 'users'

    email: Mapped[str] = mapped_column(
        String,
        unique=True,
    )

    password: Mapped[str] = mapped_column(
        String,
    )
