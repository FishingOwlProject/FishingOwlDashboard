from sqlalchemy import Float, ForeignKey, Integer, String, Text
from db import Base
from sqlalchemy.orm import Mapped, relationship, mapped_column


class CatchRecord(Base):
    __tablename__ = "catch_records"

    fish_name: Mapped[str] = mapped_column(String, nullable=True)
    fishing_spot: Mapped[str] = mapped_column(String, nullable=False)
    total_length: Mapped[float] = mapped_column(Float, nullable=True)
    fork_length: Mapped[float] = mapped_column(Float, nullable=True)
    weight: Mapped[float] = mapped_column(Float, nullable=True)
    description: Mapped[str] = mapped_column(Text, nullable=True)
    image_url: Mapped[str] = mapped_column(String, nullable=True)

    
    fish_id: Mapped[int] = mapped_column(
        Integer, 
        ForeignKey("fish.id"), 
        nullable=True
    )
    
    user_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )
    
    user: Mapped['User'] = relationship(
        "User",
        back_populates="records",
    )

    fish: Mapped['Fish'] = relationship(
        "Fish",
        back_populates="records"
    )
