from pydantic import Field

from .FishingMethodUpdateRequest import FishingMethodUpdateRequest


class FishingTechniqueUpdateRequest(FishingMethodUpdateRequest):
    fishing_method_id: int | None = Field(
        default=None,
        gt=0,
        alias='fishingMethodId',
    )