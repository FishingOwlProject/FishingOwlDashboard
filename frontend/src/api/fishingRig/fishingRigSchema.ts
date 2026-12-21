import z from 'zod'

import { fishingMethodSchema } from '../fishingMethod/fishingMethodSchema'

export const fishingRigSchema = fishingMethodSchema.extend({
  fishingMethodIds: z.array(z.number()),
  fishingTechniqueIds: z.array(z.number()),
})

export type FishingRig = z.infer<typeof fishingRigSchema>

export type FishingRigCreatePayload = Pick<
  FishingRig,
  | 'title'
  | 'content'
  | 'language'
  | 'fishingMethodIds'
  | 'fishingTechniqueIds'
>

export type FishingRigUpdatePayload = Partial<
  Pick<
    FishingRig,
    | 'title'
    | 'content'
    | 'fishingMethodIds'
    | 'fishingTechniqueIds'
  >
> & {
  language: FishingRig['language']
}