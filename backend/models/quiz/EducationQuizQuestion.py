from sqlalchemy import ForeignKey, Integer
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base


class EducationQuizQuestion(Base):
    __tablename__ = "education_quiz_questions"

    quiz_id: Mapped[int] = mapped_column(
        Integer, 
        ForeignKey("education_quizzes.id", ondelete="CASCADE"), 
        nullable=False
    )
    
    position: Mapped[int] = mapped_column(
        Integer, 
        nullable=False
    )

    quiz: Mapped['EducationQuiz'] = relationship(
        "EducationQuiz", 
        back_populates="questions"
    )
    translations: Mapped[list['EducationQuizQuestionTranslation']] = relationship(
        "EducationQuizQuestionTranslation", 
        back_populates="question", 
        cascade="all, delete-orphan"
    )
    
    options: Mapped[list['EducationQuizOption']] = relationship(
        "EducationQuizOption", 
        back_populates="question", 
        cascade="all, delete-orphan"
    )
