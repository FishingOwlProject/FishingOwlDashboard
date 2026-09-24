from sqlalchemy.orm import Mapped, relationship

from db import Base


class Diet(Base):
    __tablename__ = 'diets'

    diet_pl: Mapped['DietPlTranslation'] = relationship(
        'DietPlTranslation',
        back_populates='base_diet',
        uselist=False,
        cascade='all, delete-orphan' 
    )

    diet_en: Mapped['DietEnTranslation'] = relationship(
        'DietEnTranslation',
        back_populates='base_diet',
        uselist=False,
        cascade='all, delete-orphan'
    )