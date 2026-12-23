import { z } from 'zod'
import { Language } from '../../hooks/useLanguage'

export const protectedCatchCreateSchema = z.object({
  language: z.enum(Language),

  sectionTitle: z
    .string()
    .trim()
    .min(8, 'Tytuł musi mieć minimum 8 znaków')
    .max(128, 'Tytuł może mieć maksymalnie 128 znaków'),

  sectionContent: z
    .string()
    .trim()
    .min(10, 'Treść musi mieć minimum 10 znaków'),

  isPublished: z.boolean(),
})

export type ProtectedCatchCreate = z.infer<
  typeof protectedCatchCreateSchema
>