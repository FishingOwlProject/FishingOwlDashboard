import { createFishingApi } from '../fishingApi'

import {
  fishingRigSchema,
  type FishingRig,
  type FishingRigCreatePayload,
  type FishingRigUpdatePayload,
} from './fishingRigSchema'

export const fishingRigApi = createFishingApi<
  FishingRig,
  FishingRigCreatePayload,
  FishingRigUpdatePayload
>(
  'fishingRigs',
  fishingRigSchema,
)