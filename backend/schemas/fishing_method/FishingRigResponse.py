from pydantic import Field

from .FishingMethodResponse import FishingMethodResponse


class FishingRigResponse(FishingMethodResponse):
    fishing_method_ids: list[int] = Field(
        alias='fishingMethodIds',
    )

    fishing_technique_ids: list[int] = Field(
        alias='fishingTechniqueIds',
    )