from sqlalchemy import ForeignKey, Integer, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column

from db import Base


class FavoriteEducationMaterial(Base):
    __tablename__ = "favorite_education_materials"
    __table_args__ = (UniqueConstraint("user_id", "material_id", name="uq_favorite_education_material"),)

    user_id: Mapped[int] = mapped_column(
        Integer, 
        ForeignKey("users.id", ondelete="CASCADE"), 
        nullable=False
    )
    
    material_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("education_materials.id", ondelete="CASCADE"), 
        nullable=False
    )
