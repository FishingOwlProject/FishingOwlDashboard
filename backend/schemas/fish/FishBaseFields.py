from pydantic import Field, model_validator

from schemas.CamelMode import CamelModel

MAX_LENGTH_CM = 999.99

class FishBaseFields(CamelModel):
    latin_name: str = Field(min_length=3, max_length=150)
    is_invasive: bool = False
    min_protection_length: float | None = Field(default=None, ge=0, le=MAX_LENGTH_CM)
    max_protection_length: float | None = Field(default=None, ge=0, le=MAX_LENGTH_CM)

    @model_validator(mode="after")
    def check_length_range(self):
        low, high = self.min_protection_length, self.max_protection_length
        if low is not None and high is not None and high < low:
            raise ValueError("maxProtectionLength cannot be lower than minProtectionLength")
        return self