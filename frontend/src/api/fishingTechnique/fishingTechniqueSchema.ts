import z from 'zod'

import { fishingMethodSchema } from '../fishingMethod/fishingMethodSchema'

export const fishingTechniqueSchema = fishingMethodSchema.extend({
  fishingMethodId: z.number(),
})

export type FishingTechnique = z.infer<
  typeof fishingTechniqueSchema
>

export type FishingTechniqueCreatePayload = Pick<
  FishingTechnique,
  'title' | 'content' | 'language' | 'fishingMethodId'
>

export type FishingTechniqueUpdatePayload = Partial<
  Pick<
    FishingTechnique,
    'title' | 'content' | 'fishingMethodId'
  >
> & {
  language: FishingTechnique['language']
}