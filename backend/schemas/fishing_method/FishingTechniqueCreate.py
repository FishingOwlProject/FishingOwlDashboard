from pydantic import Field

from .FishingMethodCreate import FishingMethodCreate


class FishingTechniqueCreate(FishingMethodCreate):
    fishing_method_id: int = Field(
        gt=0,
        alias='fishingMethodId',
    )