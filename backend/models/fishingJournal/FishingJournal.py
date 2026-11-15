from datetime import date

from sqlalchemy import Date, Float, ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base


class FishingJournal(Base):
    __tablename__ = "fishing_journals"

    user_id: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    fished_on: Mapped[date] = mapped_column(Date, nullable=False)
    fishing_spot: Mapped[str] = mapped_column(String, nullable=False)
    started_at: Mapped[str | None] = mapped_column(String(5), nullable=True)
    ended_at: Mapped[str | None] = mapped_column(String(5), nullable=True)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    image_url: Mapped[str | None] = mapped_column(String, nullable=True)

    user: Mapped["User | None"] = relationship("User", back_populates="journals")
    catches: Mapped[list["JournalCatch"]] = relationship(
        "JournalCatch",
        back_populates="journal",
        cascade="all, delete-orphan",
        order_by="JournalCatch.id",
    )

