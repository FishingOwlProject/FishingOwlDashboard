from sqlalchemy import Boolean, Column, ForeignKey, Integer
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base


class EducationQuizOption(Base):
    __tablename__ = "education_quiz_options"

    question_id: Mapped[int] = mapped_column(
        Integer, 
        ForeignKey("education_quiz_questions.id", ondelete="CASCADE"), 
        nullable=False
    )
    
    position: Mapped[int] = mapped_column(
        Integer, 
        nullable=False
    )
    
    is_correct: Mapped[bool] = mapped_column(
        Boolean, 
        nullable=False, 
        default=False
    )

    question: Mapped['EducationQuizQuestion'] = relationship(
        "EducationQuizQuestion",
        back_populates="options"
    )
    
    translations: Mapped[list['EducationQuizOptionTranslation']] = relationship(
        "EducationQuizOptionTranslation", 
        back_populates="option", 
        cascade="all, delete-orphan"
    )
        
