from datetime import datetime

from sqlalchemy import DateTime, Integer
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker
from sqlalchemy.orm import DeclarativeBase, Mapped, declarative_base, mapped_column
from sqlalchemy import func
from dotenv import load_dotenv
import os


load_dotenv(override=True)
DATABASE_URL = os.getenv("DB_URL")

engine = create_async_engine(DATABASE_URL, echo=True)

SessionLocal = async_sessionmaker(
  bind=engine, 
  class_=AsyncSession, 
  expire_on_commit=False
)

class Base(DeclarativeBase):
  id: Mapped[int] = mapped_column(
    Integer,
    primary_key=True
  )

  created_at: Mapped[datetime] = mapped_column(
    DateTime(timezone=True),
    nullable=False,
    server_default=func.now()
  )

  modified_at: Mapped[datetime | None] = mapped_column(
    DateTime(timezone=True),
    nullable=True,
    onupdate=func.now()
  )

async def get_db():
    async with SessionLocal() as db:
       yield db