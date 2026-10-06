from sqlalchemy import ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base


class EducationMaterialLevel(Base):
    __tablename__ = "education_material_levels"

    material_id: Mapped[int] = mapped_column(
        Integer, 
        ForeignKey("education_materials.id", ondelete="CASCADE"), 
        primary_key=True
    )
    
    level: Mapped[str] = mapped_column(String(20), primary_key=True)

    material: Mapped['EducationMaterial'] = relationship("EducationMaterial", back_populates="levels")
