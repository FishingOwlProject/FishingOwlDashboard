from pydantic import Field, PositiveInt

from .FishingMethodCreate import FishingMethodCreate


class FishingRigCreate(FishingMethodCreate):
    fishing_method_ids: list[PositiveInt] = Field(
        default_factory=list,
        alias='fishingMethodIds',
    )

    fishing_technique_ids: list[PositiveInt] = Field(
        default_factory=list,
        alias='fishingTechniqueIds',
    )