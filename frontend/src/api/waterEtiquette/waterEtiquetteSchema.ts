import z from 'zod'

export const waterEtiquetteSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  isPublished: z.boolean(),
  language: z.enum(['pl', 'en']),
})

export type WaterEtiquette = z.infer<typeof waterEtiquetteSchema>

export type WaterEtiquetteCreatePayload = Pick<
  WaterEtiquette,
  'title' | 'description' | 'language'
>

export type WaterEtiquetteUpdatePayload = Partial<
  Pick<WaterEtiquette, 'title' | 'description'>
> & {
  language: WaterEtiquette['language']
}