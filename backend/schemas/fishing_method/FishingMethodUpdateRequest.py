from pydantic import BaseModel, ConfigDict, Field, model_validator


class FishingMethodUpdateRequest(BaseModel):
    model_config = ConfigDict(
        str_strip_whitespace=True,
        extra='forbid',
    )

    title: str | None = Field(default=None, min_length=1)
    content: str | None = Field(default=None, min_length=1)

    @model_validator(mode='after')
    def validate_changes(self):
        if not self.model_fields_set:
            raise ValueError('At least one field is required.')

        for field in self.model_fields_set:
            if getattr(self, field) is None:
                raise ValueError(f'{field} cannot be null.')

        return self