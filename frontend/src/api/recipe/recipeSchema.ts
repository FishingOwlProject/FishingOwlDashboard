import z from 'zod'

export const recipeSchema = z.object({
  id: z.number(),
  name: z.string(),
  content: z.string(),
})

export type Recipe = z.infer<typeof recipeSchema>