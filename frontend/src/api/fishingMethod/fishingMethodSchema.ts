import z from 'zod'

export const fishingMethodSchema = z.object({
  id: z.number(),
  title: z.string(),
  content: z.string(),
  language: z.enum(['pl', 'en']),
  isPublished: z.boolean(),
})

export type FishingMethod = z.infer<typeof fishingMethodSchema>

export type FishingMethodCreatePayload = Pick<
  FishingMethod,
  'title' | 'content' | 'language'
>

export type FishingMethodUpdatePayload = Partial<
  Pick<FishingMethod, 'title' | 'content'>
> & {
  language: FishingMethod['language']
}