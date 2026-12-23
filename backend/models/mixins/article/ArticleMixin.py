from db import Base
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import Text

class ArticleMixin:  
  section_title: Mapped[str] = mapped_column(Text, nullable=False)
  section_content: Mapped[str] = mapped_column(Text, nullable=False)
