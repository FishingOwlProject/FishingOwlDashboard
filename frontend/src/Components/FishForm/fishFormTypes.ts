import {
  fishSchema,
  type Fish,
  type FishResponse,
} from '../../Api/fish/fishSchema'

export const languages = ['pl', 'en'] as const

export type FishLanguage = typeof languages[number]

export const labels = {
  name: 'Nazwa',
  family: 'Rodzina',
  habitatType: 'Siedlisko',
  description: 'Opis',
}

export type Field = keyof typeof labels

export const fields = Object.keys(labels) as Field[]

export type Translation = Pick<Fish, Field>

export type FishFormValues = Record<FishLanguage, Translation> & {
  latinName: string
  isInvasive: boolean
  minProtectionLength: string
  maxProtectionLength: string
  image: string
  image_file: File | null
}

export type SavedFish = FishResponse

export type SavedVersions = Partial<
  Record<FishLanguage, SavedFish>
>

function translation(fish?: SavedFish): Translation {
  return {
    name: fish?.name ?? '',
    family: fish?.family ?? '',
    habitatType: fish?.habitatType ?? '',
    description: fish?.description ?? '',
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
    latinName: fish?.latinName ?? '',
    isInvasive: fish?.isInvasive ?? false,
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

/** An empty input means "no limit" (null), not 0. */
export function toLength(value: string): number | null {
  return value.trim() === '' ? null : Number(value)
}

export function asFish(
  values: FishFormValues,
  language: FishLanguage,
): Fish {
  return {
    ...values[language],
    language,
    latinName: values.latinName,
    isInvasive: values.isInvasive,
    isPublished: false,
    minProtectionLength: toLength(values.minProtectionLength),
    maxProtectionLength: toLength(values.maxProtectionLength),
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

      errors[key] = issue.message
    }
  }

  return errors
}