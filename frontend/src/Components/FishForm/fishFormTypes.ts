import { fishSchema, type Fish } from '../../Api/fish/fishSchema'

export const languages = ['pl', 'en'] as const

export type FishLanguage = typeof languages[number]

export const labels = {
  name: 'Nazwa',
  description: 'Opis',
  appearance: 'Wygląd',
  preferences: 'Preferencje',
  feedingPlaces: 'Miejsca żerowania',
  handling: 'Postępowanie z rybą',
}

export type Field = keyof typeof labels

export const fields = Object.keys(labels) as Field[]

export type Translation = Pick<Fish, Field>

export type FishFormValues = Record<FishLanguage, Translation> & {
  minProtectionLength: string
  maxProtectionLength: string
  image: string
  image_file: File | null
}

export type SavedFish = Fish & {
  id: number
  isPublished: boolean
}

export type SavedVersions = Partial<
  Record<FishLanguage, SavedFish>
>

function translation(fish?: Fish): Translation {
  return {
    name: fish?.name ?? '',
    description: fish?.description ?? '',
    appearance: fish?.appearance ?? '',
    preferences: fish?.preferences ?? '',
    feedingPlaces: fish?.feedingPlaces ?? '',
    handling: fish?.handling ?? '',
  }
}

export function initialValues(
  saved: SavedVersions,
): FishFormValues {
  const fish = saved.pl ?? saved.en

  return {
    pl: translation(saved.pl),
    en: translation(saved.en),
    image: fish?.image ?? '',
    image_file: null,
    minProtectionLength: String(
      fish?.minProtectionLength ?? '',
    ),
    maxProtectionLength: String(
      fish?.maxProtectionLength ?? '',
    ),
  }
}

export function hasText(text: Translation) {
  return fields.some(
    (field) => text[field].trim() !== '',
  )
}

export function asFish(
  values: FishFormValues,
  language: FishLanguage,
): Fish {
  return {
    ...values[language],
    language,
    minProtectionLength: Number(values.minProtectionLength),
    maxProtectionLength: Number(values.maxProtectionLength),
    image_file: values.image_file,
    image: values.image,
  }
}

export function validate(
  values: FishFormValues,
  saved: SavedVersions,
) {
  const errors: Record<string, string> = {}

  if (!values.image_file && !saved.pl && !saved.en) {
    errors.image = 'Wybierz zdjęcie ryby.'
  }

  if (!languages.some((lang) => hasText(values[lang]))) {
    errors.form = 'Uzupełnij przynajmniej jedną wersję językową.'
  }

  for (const lang of languages) {
    if (!saved[lang] && !hasText(values[lang])) continue

    const result = fishSchema.safeParse(
      asFish(values, lang),
    )

    if (result.success) continue

    for (const issue of result.error.issues) {
      const field = String(issue.path[0])

      const key = fields.includes(field as Field)
        ? lang + '.' + field
        : field

      errors[key] =
        field === 'preferences'
          ? 'Preferencje muszą mieć przynajmniej 8 znaków.'
          : issue.message
    }
  }

  return errors
}