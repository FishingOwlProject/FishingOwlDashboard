from sqlalchemy import ForeignKey, Integer, BigInteger
from sqlalchemy.orm import Mapped, mapped_column

from db import Base


class FavoriteEducationMaterial(Base):
    __tablename__ = "favorite_education_materials"
    id = None

    user_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        primary_key=True,
        nullable=False
    )

    material_id: Mapped[int] = mapped_column(
        BigInteger,
        ForeignKey("education_materials.id", ondelete="CASCADE"),
        primary_key=True,
        nullable=False
    )