from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from schemas.fish import FishPostResponse, FishPostRequest
from models.fish import Fish, FishENTranslations, FishPLTranslations

from db import SessionLocal

app = FastAPI()

# Implement inserting data about recipes, diets, equipments, habitats

# @dataclass
# class FishPostRequest(BaseModel):
#     name: str = Field(
#         ..., 
#         min_length=3
#     )
#     min_protection_length: float = Field(
#         ..., 
#         gt=-1
#     )
    # max_protection_length: float = Field(
    #     ..., 
    #     gt=-1
    # )
    # is_endangered: bool = Field(...)
    # description: str = Field(..., min_length=15)
    # appearance: str = Field(..., min_length=15)
    # feeding_places: str = Field(..., min_length=15)
    # preferences: str = Field(..., min_length=15)
    # handling: str = Field(..., min_length=15)

    # languague: str
    # created_at: datetime.datetime = Field(...)
    # modified_at: datetime.datetime


# @dataclass
# class FishPostResponse():
#     name: str
#     min_protection_length: float
#     max_protection_length: float
#     is_endangered: bool
#     description: str
#     appearance: str
#     feeding_places: str
#     preferences: str
#     handling: str


# class Fish(Base):
#     __tablename__ = 'fish'

#     id = Column(Integer, primary_key=True)
#     min_protection_length = Column(Float, nullable=False)
#     max_protection_length = Column(Float, nullable=False)
#     is_endangered = Column(Boolean)

#     fish_pl = relationship(
#         'FishPLTranslations',
#         back_populates='base_fish',
#         uselist=False
#     )

#     fish_en = relationship(
#         'FishENTranslations',
#         back_populates='base_fish',
#         uselist=False
#     )

#     created_at = Column(DateTime, nullable=False)
#     modified_at = Column(DateTime, nullable=True)


# class FishPLTranslations(Base):
#     __tablename__ = 'fish_pl_translations'

#     id = Column(Integer, primary_key=True)
#     name = Column(String, unique=True, nullable=False)
#     description = Column(String, nullable=False)
#     appearance = Column(String, nullable=False)
#     feeding_places = Column(String, nullable=False)
#     preferences = Column(String, nullable=False)
#     handling = Column(String, nullable=False)

#     fish_id = Column(
#         Integer, 
#         ForeignKey('fish.id'), 
#         nullable=False,
#         unique=True
#     )

#     base_fish = relationship(
#         'Fish',
#         back_populates='fish_pl'
#     )


#     created_at = Column(DateTime, nullable=False)
#     modified_at = Column(DateTime, nullable=True)


# class FishENTranslations(Base):
#     __tablename__ = 'fish_en_translations'

#     id = Column(Integer, primary_key=True)
#     name = Column(String, unique=True, nullable=False)
#     description = Column(String, nullable=False)
#     appearance = Column(String, nullable=False)
#     feeding_places = Column(String, nullable=False)
#     preferences = Column(String, nullable=False)
#     handling = Column(String, nullable=False)

#     fish_id = Column(
#         Integer, 
#         ForeignKey('fish.id'), 
#         nullable=False,
#         unique=True
#     )

#     base_fish = relationship(
#         'Fish',
#         back_populates='fish_en'
#     )

#     created_at = Column(DateTime, nullable=False)
#     modified_at = Column(DateTime, nullable=True)


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=400,
        content={
            "status": "error",
            "message": "Validation error",
            "details": exc.errors(),
            "data": exc.body
        }
    )


@app.post("/api/v1/fish", response_model=FishPostResponse)
async def create_fish(fish: FishPostRequest):
    db = SessionLocal()

    try:
        new_fish: Fish = Fish(
            min_protection_length = fish.min_protection_length,
            max_protection_length = fish.max_protection_length,
            is_endangered = fish.is_endangered,
            created_at = fish.created_at,
            modified_at = fish.modified_at
        )

        if fish.languague == 'en':
            new_fish.fish_en = FishENTranslations(
                name=fish.name,
                description=fish.description,
                appearance=fish.appearance,
                feeding_places=fish.feeding_places,
                preferences=fish.preferences,
                handling=fish.handling,
                created_at=fish.created_at,
                modified_at=fish.modified_at
            )

        elif fish.languague == 'pl':
            new_fish.fish_pl = FishPLTranslations(
                name=fish.name,
                description=fish.description,
                appearance=fish.appearance,
                feeding_places=fish.feeding_places,
                preferences=fish.preferences,
                handling=fish.handling,
                created_at=fish.created_at,
                modified_at=fish.modified_at
            )

        else:
            raise RequestValidationError("Unsupported language")


        db.add(new_fish)
        db.commit()
        db.refresh(new_fish)

        return FishPostResponse(
            name=fish.name,
            min_protection_length=fish.min_protection_length,
            max_protection_length=fish.max_protection_length,
            is_endangered=fish.is_endangered,
            description=fish.description,
            appearance=fish.appearance,
            feeding_places=fish.feeding_places,
            preferences=fish.preferences,
            handling=fish.handling
        )

    finally:
        db.close()