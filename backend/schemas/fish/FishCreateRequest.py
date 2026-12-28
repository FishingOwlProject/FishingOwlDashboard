from schemas.fish.FishBaseFields import FishBaseFields
from schemas.fish.FishTranslationFields import FishTranslationFields


class FishCreateRequest(FishTranslationFields, FishBaseFields):
    is_published: bool = False