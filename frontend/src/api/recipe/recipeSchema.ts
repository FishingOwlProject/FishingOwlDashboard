import z from 'zod'

export const recipeSchema = z.object({
  id: z.number(),
  name: z.string(),
  fish: z.string().nullable(),
  ingredients: z.string().nullable(),
  preparation: z.string().nullable(),
  how_to_use: z.string().nullable(),
  isPublished: z.boolean(),
  language: z.enum(['pl', 'en']),
})

export type Recipe = z.infer<typeof recipeSchema>