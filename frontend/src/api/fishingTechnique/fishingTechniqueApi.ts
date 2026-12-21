import { createFishingApi } from '../fishingApi'

import {
  fishingTechniqueSchema,
  type FishingTechnique,
  type FishingTechniqueCreatePayload,
  type FishingTechniqueUpdatePayload,
} from './fishingTechniqueSchema'

export const fishingTechniqueApi = createFishingApi<
  FishingTechnique,
  FishingTechniqueCreatePayload,
  FishingTechniqueUpdatePayload
>(
  'fishingTechniques',
  fishingTechniqueSchema,
)