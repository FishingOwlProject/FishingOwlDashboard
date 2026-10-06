from sqlalchemy import ForeignKey, Integer, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from enums import Language
from db import Base


class EducationQuizOptionTranslation(Base):
    __tablename__ = "education_quiz_option_translations"
    __table_args__ = (UniqueConstraint("option_id", "language", name="uq_education_quiz_option_translation"),)

    option_id: Mapped[int] = mapped_column(
        Integer, 
        ForeignKey("education_quiz_options.id", ondelete="CASCADE"), 
        nullable=False
    )
    
    language: Mapped[Language] = mapped_column(
        String(2), nullable=False
    )
    
    content: Mapped[str] = mapped_column(
        Text, nullable=False
    )

    option: Mapped['EducationQuizOption'] = relationship(
        "EducationQuizOption", back_populates="translations"
    )
