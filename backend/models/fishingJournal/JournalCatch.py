from sqlalchemy import Float, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db import Base


class JournalCatch(Base):
    __tablename__ = "journal_catches"

    journal_id: Mapped[int] = mapped_column(
        ForeignKey("fishing_journals.id", ondelete="CASCADE"),
        nullable=False,
    )
    fish_id: Mapped[int | None] = mapped_column(ForeignKey("fish.id"), nullable=True)
    fish_name: Mapped[str] = mapped_column(String, nullable=False)
    count: Mapped[int] = mapped_column(Integer, nullable=False, default=1)
    total_length: Mapped[float | None] = mapped_column(Float, nullable=True)
    weight: Mapped[float | None] = mapped_column(Float, nullable=True)

    journal: Mapped["FishingJournal"] = relationship("FishingJournal", back_populates="catches")
    fish: Mapped["Fish | None"] = relationship("Fish")

