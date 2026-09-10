import z from 'zod';
import { Language } from '../../hooks/useLanguage';

export const fishCreateSchema = z.object({
  name: z.string().trim().min(2),

  minProtectionLength: z.number().gte(0),

  maxProtectionLength: z.number().gte(0),

  description: z.string().min(15),

  appearance: z.string().min(15),

  feedingPlaces: z.string().min(15),

  preferences: z.string().min(15),

  handling: z.string().min(15),

  isEndangered: z.boolean(),

  language: z.enum(Language)
})
.refine(
  (data) => data.minProtectionLength < data.maxProtectionLength,
  {
    message: 'Minimum protection length cannot be greater than maximum protection length',
    path: ['minProtectionLength', 'maxProtectionLength']
  }
)

export type fishCreateQuery = z.infer<typeof fishCreateSchema>