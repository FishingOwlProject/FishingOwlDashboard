from sqlalchemy import ForeignKey, Integer, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from enums import Language
from db import Base


class EducationMaterialTranslation(Base):
    __tablename__ = "education_material_translations"
    __table_args__ = (UniqueConstraint("material_id", "language", name="uq_education_material_translation"),)

    material_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("education_materials.id", ondelete="CASCADE"), 
        nullable=False
    )
    language: Mapped[Language] = mapped_column(String(2), nullable=False)
    
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    
    description: Mapped[str] = mapped_column(Text, nullable=False)
    
    content: Mapped[str] = mapped_column(Text)

    material: Mapped['EducationMaterial'] = relationship("EducationMaterial", back_populates="translations")
