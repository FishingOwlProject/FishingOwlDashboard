from schemas.fish.FishBaseFields import FishBaseFields
from schemas.fish.FishTranslationFields import FishTranslationFields

class FishUpdateRequest(FishTranslationFields, FishBaseFields):
    is_published: bool