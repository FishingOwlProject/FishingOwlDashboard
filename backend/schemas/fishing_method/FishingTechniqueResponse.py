from pydantic import Field

from .FishingMethodResponse import FishingMethodResponse


class FishingTechniqueResponse(FishingMethodResponse):
    fishing_method_id: int = Field(alias='fishingMethodId')