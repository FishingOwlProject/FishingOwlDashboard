import { getApiUrl } from '../../Api/getApiUrl'
import { fishToFormData } from '../../Api/fish/fishToFormData'
import { fishSchema } from '../../Api/fish/fishSchema'

import {
  asFish,
  fields,
  hasText,
  languages,
  toLength,
  type FishFormValues,
  type SavedFish,
  type SavedVersions,
} from './fishFormTypes'

const url = getApiUrl() + '/api/v1/fish'

async function readFish(
  response: Response,
): Promise<SavedFish> {
  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(
      data?.details?.[0]?.message ??
        data?.detail?.[0]?.msg ??
        data?.detail ??
        'Nie udało się zapisać danych ryby.',
    )
  }

  if (
    !Number.isInteger(data?.id) ||
    typeof data.isPublished !== 'boolean'
  ) {
    throw new Error(
      'Niepełna odpowiedź API ryb. Sprawdź ID i status publikacji.',
    )
  }

  return data
}

export async function fetchVersions(
  id: number,
): Promise<SavedVersions> {
  const [pl, en] = await Promise.all(
    languages.map(async (lang) => {
      const response = await fetch(
        `${url}/${id}?language=${lang}&publicationStatus=all`,
      )

      if (response.status === 404) {
        return undefined
      }

      return readFish(response)
    }),
  )

  if (!pl && !en) {
    throw new Error('Nie znaleziono ryby.')
  }

  return { pl, en }
}

export async function saveVersions(
  values: FishFormValues,
  saved: SavedVersions,
  uploaded: File | null,
  onSaved: (
    versions: SavedVersions,
    file: File | null,
  ) => void,
) {
  let versions = { ...saved }
  let uploadedFile = uploaded

  const base = saved.pl ?? saved.en

  let id = base?.id

  let sharedChanged =
    values.latinName.trim() !== base?.latinName ||
    values.isInvasive !== base?.isInvasive ||
    toLength(values.minProtectionLength) !== base?.minProtectionLength ||
    toLength(values.maxProtectionLength) !== base?.maxProtectionLength ||
    (!!values.image_file && values.image_file !== uploaded)

  const order = [
    ...languages.filter((lang) => saved[lang]),
    ...languages.filter((lang) => !saved[lang]),
  ]

  for (const lang of order) {
    const current = versions[lang]

    if (!hasText(values[lang])) {
      if (current) {
        throw new Error(
          'Nie można wyczyścić zapisanego tłumaczenia.',
        )
      }

      continue
    }

    const fish = fishSchema.parse(
      asFish(values, lang),
    )

    if (
      current &&
      !sharedChanged &&
      fields.every(
        (field) => fish[field] === current[field],
      )
    ) {
      continue
    }

    let response: Response

    if (id !== undefined && !current) {
      response = await fetch(
        `${url}/${id}/fishTranslation`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: fish.name,
            family: fish.family,
            habitatType: fish.habitatType,
            description: fish.description,
            language: lang,
          }),
        },
      )
    } else {
      const payload = {
        ...fish,
        isPublished: current?.isPublished ?? false,
        image_file:
          values.image_file === uploadedFile
            ? null
            : values.image_file,
      }

      response = await fetch(
        current ? `${url}/${current.id}` : url,
        {
          method: current ? 'PUT' : 'POST',
          body: fishToFormData(payload),
        },
      )
    }

    const record = await readFish(response)

    id = record.id
    sharedChanged = false
    uploadedFile = values.image_file

    versions = {
      ...versions,
      [lang]: record,
    }

    for (const key of languages) {
      const existing = versions[key]

      if (existing) {
        versions[key] = {
          ...existing,
          image: record.image,
          latinName: record.latinName,
          isInvasive: record.isInvasive,
          minProtectionLength: record.minProtectionLength,
          maxProtectionLength: record.maxProtectionLength,
        }
      }
    }

    onSaved(versions, uploadedFile)
  }
}