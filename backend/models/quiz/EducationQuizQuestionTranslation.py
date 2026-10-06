from sqlalchemy import ForeignKey, Integer, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from enums import Language
from db import Base


class EducationQuizQuestionTranslation(Base):
    __tablename__ = "education_quiz_question_translations"
    __table_args__ = (UniqueConstraint("question_id", "language", name="uq_education_quiz_question_translation"),)

    question_id: Mapped[int] = mapped_column(
        Integer, 
        ForeignKey("education_quiz_questions.id", ondelete="CASCADE"), 
        nullable=False
    )
    
    language: Mapped[Language] = mapped_column(
        String(2), 
        nullable=False
    )
    
    content: Mapped[str] = mapped_column(
        Text, 
        nullable=False
    )

    question: Mapped['EducationQuizQuestion'] = relationship(
        "EducationQuizQuestion", 
        back_populates="translations"
    )
