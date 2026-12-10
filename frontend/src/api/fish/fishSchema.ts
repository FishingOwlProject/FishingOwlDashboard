import z from 'zod'
import { Language } from '../../hooks/useLanguage'

const minTextLength = 8
const maxFileSizeMB = 8
const minFeedingPlacesLength = 5

export const fishSchema = z.object({
  name: z.string()
    .trim()
    .min(2, {
      error: 'Ryba musi mieć nazwę pomiędzy 2 a 255 znakami'
    })
    .max(255, {
    error: 'Ryba musi mieć nazwę pomiędzy 2 a 255 znakami'
  }),

  minProtectionLength: z.number().gte(0, {
    error: 'Minimalny wymiar ochronny nie może być mniejszy niż 0'
  }).nullable(),

  maxProtectionLength: z.number().gte(0, {
    error: 'Maksymalny wymiar ochronny nie może być mniejszy niż 0'
  }).nullable(),

  description: z.string({
  }).trim().min(minTextLength, {
    error: `Opis musi mieć przynajmniej ${minTextLength} znaków`
  }),

  appearance: z.string().trim().min(minTextLength, {
    error: `Wygląd musi mieć przynajmniej ${minTextLength} znaków`
  }),

  feedingPlaces: z.string().trim().min(minFeedingPlacesLength, {
    error: `Miejsca żerowania muszą mieć przynajmniej ${minFeedingPlacesLength} znaków`
  }),

  preferences: z.string().trim().min(minTextLength,{
    error: `Wygląd musi mieć przynajmniej ${minTextLength} znaków`
  }),

  handling: z.string().trim().min(minTextLength, { 
    error: `Obchodzenie się musi mieć przynajmniej ${minTextLength} znaków`
  }),

  language: z.enum(Language, { error: 'Dozwolone języki to polski i angielski' }),

  image_file: z.file().max(maxFileSizeMB * 1024 * 1024, {error: `Zdjęcie nie może mieć więcej niż ${maxFileSizeMB} MB`}).nullish()
})

export type Fish = z.infer<typeof fishSchema> & {
  id?: number
  image?: string
}
