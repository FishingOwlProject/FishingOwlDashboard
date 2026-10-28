from sqlalchemy import CheckConstraint, ForeignKey, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column

from db import Base


class SavedItem(Base):
    """Zapisana ryba lub materiał edukacyjny."""

    __tablename__ = "saved_items"

    __table_args__ = (
        CheckConstraint(
            "(fish_id IS NOT NULL AND material_id IS NULL) OR "
            "(fish_id IS NULL AND material_id IS NOT NULL)",
            name="ck_saved_item_target",
        ),
        UniqueConstraint(
            "owner_id",
            "fish_id",
            name="uq_saved_fish",
        ),
        UniqueConstraint(
            "owner_id",
            "material_id",
            name="uq_saved_material",
        ),
    )

    owner_id: Mapped[int] = mapped_column(
        ForeignKey("favorite_owners.id", ondelete="CASCADE"),
        index=True,
    )

    fish_id: Mapped[int | None] = mapped_column(
        ForeignKey("fish.id", ondelete="CASCADE"),
        nullable=True,
    )

    material_id: Mapped[int | None] = mapped_column(
        ForeignKey("education_materials.id", ondelete="CASCADE"),
        nullable=True,
    )