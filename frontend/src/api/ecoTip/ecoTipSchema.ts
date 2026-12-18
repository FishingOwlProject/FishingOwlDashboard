import z from 'zod'

export const ecoTipSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  isPublished: z.boolean(),
  language: z.enum(['pl', 'en']),
})

export type EcoTip = z.infer<typeof ecoTipSchema>

export type EcoTipCreatePayload = Pick<
  EcoTip,
  'title' | 'description' | 'language'
>

export type EcoTipUpdatePayload = Partial<
  Pick<EcoTip, 'title' | 'description'>
> & {
  language: EcoTip['language']
}