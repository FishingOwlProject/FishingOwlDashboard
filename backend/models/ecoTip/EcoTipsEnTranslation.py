from sqlalchemy import String, Text
from sqlalchemy.orm import Mapped, mapped_column

from db import Base


class EcoTipsEnTranslation(Base):
  __tablename__ = 'eco_tips_en_translations'

  title: Mapped[str] = mapped_column(
    String
  )

  description: Mapped[str] = mapped_column(
    Text
  )