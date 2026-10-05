import z from 'zod'
import { Language } from '../../hooks/useLanguage'

export const fishSchema = z.object({
  id: z.number().optional(),

  name: z.string().trim().min(2).max(255),

  minProtectionLength: z.number().gte(0),

  maxProtectionLength: z.number().gte(0),

  description: z.string().min(10).trim(),

  appearance: z.string().trim().min(10),

  feedingPlaces: z.string().trim().min(10),

  preferences: z.string().trim().min(10),

  handling: z.string().trim().min(10),

  isEndangered: z.boolean(),

  language: z.enum(Language),
})

export type Fish = z.infer<typeof fishSchema>
