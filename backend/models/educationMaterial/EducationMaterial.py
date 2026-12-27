from sqlalchemy import Boolean, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base


class EducationMaterial(Base):
    __tablename__ = "education_materials"

    material_type: Mapped[str] = mapped_column(
        String(20), 
        nullable=False
    )
    
    image_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    
    file_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    
    duration_minutes: Mapped[int | None] = mapped_column(Integer, nullable=True)
    
    is_published: Mapped[bool] = mapped_column(
        Boolean, 
        nullable=False, 
        default=False
    )

    translations: Mapped[list['EducationMaterialTranslation']] = relationship(
        "EducationMaterialTranslation", 
        back_populates="material", 
        cascade="all, delete-orphan"
    )
    
    levels: Mapped[list['EducationMaterialLevel']] = relationship(
        "EducationMaterialLevel", 
        back_populates="material", 
        cascade="all, delete-orphan"
    )
    
    quiz: Mapped['EducationQuiz'] = relationship(
        "EducationQuiz", 
        back_populates="material", 
        uselist=False, 
        cascade="all, delete-orphan"
    )
