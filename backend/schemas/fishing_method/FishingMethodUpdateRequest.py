from pydantic import BaseModel, ConfigDict, Field, model_validator

from enums import ExclusiveLanguage


class FishingMethodUpdateRequest(BaseModel):
    model_config = ConfigDict(
        str_strip_whitespace=True,
        extra='forbid',
    )

    title: str | None = Field(default=None, min_length=1)
    content: str | None = Field(default=None, min_length=1)
    language: ExclusiveLanguage

    @model_validator(mode='after')
    def validate_changes(self):
        changed_fields = self.model_fields_set - {'language'}

        if not changed_fields:
            raise ValueError('At least one field is required.')

        for field in changed_fields:
            if getattr(self, field) is None:
                raise ValueError(f'{field} cannot be null.')

        return self