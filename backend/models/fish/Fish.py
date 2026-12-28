from sqlalchemy import Boolean, CheckConstraint, Integer, Numeric, String, UniqueConstraint, false
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base


class Fish(Base):
    __tablename__ = "fish"

    __table_args__ = (
        UniqueConstraint("latin_name", name="uq_fish_latin_name"),
        CheckConstraint(
            "max_protection_length >= min_protection_length",
            name="ck_fish_protection_length_range",
        ),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    latin_name: Mapped[str] = mapped_column(String(150), nullable=False)
    is_invasive: Mapped[bool] = mapped_column(
        Boolean, nullable=False, default=False, server_default=false()
    )
    min_protection_length: Mapped[float | None] = mapped_column(Numeric(5, 2, asdecimal=False))
    max_protection_length: Mapped[float | None] = mapped_column(Numeric(5, 2, asdecimal=False))
    image: Mapped[str] = mapped_column(String, nullable=False, default="")

    fish_translations: Mapped[list["FishTranslation"]] = relationship(
        back_populates="base_fish",
        cascade="all, delete-orphan",
    )
