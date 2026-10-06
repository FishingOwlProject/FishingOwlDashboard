from sqlalchemy import ForeignKey, Integer
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base


class EducationQuiz(Base):
    __tablename__ = "education_quizzes"

    material_id: Mapped[int] = mapped_column(
        Integer, 
        ForeignKey(
            "education_materials.id", ondelete="CASCADE"
        ), 
        nullable=False, 
        unique=True
    )
    
    passing_score: Mapped[int] = mapped_column(
        Integer, 
        nullable=False, 
        default=0
    )

    material: Mapped['EducationMaterial'] = relationship(
        "EducationMaterial", 
        back_populates="quiz"
    )

    questions: Mapped[list['EducationQuizQuestion']] = relationship(
        'EducationQuizQuestion', 
        back_populates="quiz", 
        cascade="all, delete-orphan"
    )
