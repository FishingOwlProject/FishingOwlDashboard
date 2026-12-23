import { z } from 'zod'

export const protectedCatchUpdateSchema = z.object({
  sectionTitle: z
    .string()
    .trim()
    .min(1, 'Tytuł sekcji jest wymagany')
    .max(255, 'Tytuł może mieć maksymalnie 255 znaków'),

  sectionContent: z
    .string()
    .trim()
    .min(1, 'Treść sekcji jest wymagana'),

  orderNumber: z
    .number()
    .int('Numer kolejności musi być liczbą całkowitą')
    .min(0, 'Numer kolejności nie może być ujemny'),

  isPublished: z.boolean(),
})

export type ProtectedCatchUpdate = z.infer<
  typeof protectedCatchUpdateSchema
>