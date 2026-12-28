import z from 'zod'
import { Language } from '../../hooks/useLanguage'

const minTextLength = 8
const maxFileSizeMB = 8
const maxLengthCm = 999.99

export const fishSchema = z.object({
  latinName: z.string()
    .trim()
    .min(3, { error: 'Nazwa łacińska musi mieć od 3 do 150 znaków' })
    .max(150, { error: 'Nazwa łacińska musi mieć od 3 do 150 znaków' }),

  isInvasive: z.boolean(),

  minProtectionLength: z.number()
    .gte(0, { error: 'Minimalny wymiar ochronny nie może być mniejszy niż 0' })
    .lte(maxLengthCm, { error: `Minimalny wymiar ochronny nie może być większy niż ${maxLengthCm}` })
    .nullable(),

  maxProtectionLength: z.number()
    .gte(0, { error: 'Maksymalny wymiar ochronny nie może być mniejszy niż 0' })
    .lte(maxLengthCm, { error: `Maksymalny wymiar ochronny nie może być większy niż ${maxLengthCm}` })
    .nullable(),

  name: z.string()
    .trim()
    .min(2, { error: 'Ryba musi mieć nazwę pomiędzy 2 a 255 znakami' })
    .max(255, { error: 'Ryba musi mieć nazwę pomiędzy 2 a 255 znakami' }),

  family: z.string()
    .trim()
    .min(2, { error: 'Rodzina musi mieć od 2 do 100 znaków' })
    .max(100, { error: 'Rodzina musi mieć od 2 do 100 znaków' }),

  habitatType: z.string()
    .trim()
    .min(2, { error: 'Siedlisko musi mieć od 2 do 255 znaków' })
    .max(255, { error: 'Siedlisko musi mieć od 2 do 255 znaków' }),

  description: z.string()
    .trim()
    .min(minTextLength, { error: `Opis musi mieć przynajmniej ${minTextLength} znaków` }),

  isPublished: z.boolean(),

  language: z.enum(Language, { error: 'Dozwolone języki to polski i angielski' }),

  image_file: z.file()
    .max(maxFileSizeMB * 1024 * 1024, { error: `Zdjęcie nie może mieć więcej niż ${maxFileSizeMB} MB` })
    .nullish(),
}).refine(
  ({ minProtectionLength: min, maxProtectionLength: max }) => min === null || max === null || max >= min,
  { error: 'Maksymalny wymiar nie może być mniejszy niż minimalny', path: ['maxProtectionLength'] },
)

/** Values sent to the API (form data). */
export type Fish = z.infer<typeof fishSchema> & {
  id?: number
  image?: string
}

/** Object returned by the API. */
export type FishResponse = Omit<Fish, 'image_file' | 'id' | 'image'> & {
  id: number
  image: string
}
