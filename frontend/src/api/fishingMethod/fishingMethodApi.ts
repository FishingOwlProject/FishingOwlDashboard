import { createFishingApi } from '../fishingApi'

import {
  fishingMethodSchema,
  type FishingMethod,
  type FishingMethodCreatePayload,
  type FishingMethodUpdatePayload,
} from './fishingMethodSchema'

export const fishingMethodApi = createFishingApi<
  FishingMethod,
  FishingMethodCreatePayload,
  FishingMethodUpdatePayload
>(
  'fishingMethods',
  fishingMethodSchema,
)
