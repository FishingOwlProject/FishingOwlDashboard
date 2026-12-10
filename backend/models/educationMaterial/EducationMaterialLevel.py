from sqlalchemy import ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base


class EducationMaterialLevel(Base):
    __tablename__ = "education_material_levels"

    material_id: Mapped[int] = mapped_column(
        Integer, 
        ForeignKey("education_materials.id", ondelete="CASCADE"), 
        nullable=False
    )
    
    level: Mapped[str] = mapped_column(String(20), nullable=False)

    material: Mapped['EducationMaterial'] = relationship("EducationMaterial", back_populates="levels")
