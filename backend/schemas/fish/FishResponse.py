from schemas.CamelMode import CamelModel


class FishResponse(CamelModel):
    id: int
    latin_name: str
    is_invasive: bool
    min_protection_length: float | None
    max_protection_length: float | None
    image: str
    language: str
    name: str
    family: str
    habitat_type: str
    description: str
    is_published: bool
