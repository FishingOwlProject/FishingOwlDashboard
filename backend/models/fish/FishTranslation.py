from sqlalchemy import ForeignKey, Integer, String, Text, Boolean, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship
from db import Base

class FishTranslation(Base):
    __tablename__ = "fish_translations"

    __table_args__ = (
        UniqueConstraint("fish_id", "language", name="uq_fish_translation_language"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    fish_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("fish.id", ondelete="CASCADE"), nullable=False
    )
    language: Mapped[str] = mapped_column(String(3), nullable=False)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    family: Mapped[str] = mapped_column(String(100), nullable=False)
    habitat_type: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    is_published: Mapped[bool] = mapped_column(Boolean, nullable=False)

    base_fish: Mapped["Fish"] = relationship(back_populates="fish_translations")
