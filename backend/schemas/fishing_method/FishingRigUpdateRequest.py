from pydantic import Field, PositiveInt

from .FishingMethodUpdateRequest import FishingMethodUpdateRequest


class FishingRigUpdateRequest(FishingMethodUpdateRequest):
    fishing_method_ids: list[PositiveInt] | None = Field(
        default=None,
        alias='fishingMethodIds',
    )

    fishing_technique_ids: list[PositiveInt] | None = Field(
        default=None,
        alias='fishingTechniqueIds',
    )