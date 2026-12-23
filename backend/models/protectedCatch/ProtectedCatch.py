from sqlalchemy import Boolean, Integer, String

from enums import ExclusiveLanguage
from models.mixins.article import ArticleMixin
from db import Base
from sqlalchemy.orm import Mapped, mapped_column 


class ProtectedCatch(ArticleMixin, Base):
  __tablename__ = 'protected_catches'

  
  order_number: Mapped[int] = mapped_column(
    Integer,
    nullable=False,
    default=0,
  )
  is_published: Mapped[bool] = mapped_column(Boolean, nullable=False)
  language: Mapped[ExclusiveLanguage] = mapped_column(
    String(3),
    nullable=False
  )
