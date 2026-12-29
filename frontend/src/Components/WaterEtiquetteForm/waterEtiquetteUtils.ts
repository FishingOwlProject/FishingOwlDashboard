import type { WaterEtiquetteTranslationFormValues } from "./waterEtiquetteFormTypes"

export const normalizeNewlines = (
  value: string | null | undefined,
): string =>
  (value ?? '').replace(/\\+r\\+n|\\+n|\r\n?/g, '\n')

export const normalizeWaterEtiquetteTranslation = (
  translation: WaterEtiquetteTranslationFormValues,
): WaterEtiquetteTranslationFormValues => ({
  title: translation.title.trim(),
  description: normalizeNewlines(
    translation.description
  ).trim(),
})

export const hasTranslationContent = (
  translation: WaterEtiquetteTranslationFormValues,
): boolean => {
  return Boolean(
    translation.title.trim() ||
    translation.description.trim()
  )
}

export const validateWaterEtiquetteTipTranslation = (
  translation: WaterEtiquetteTranslationFormValues,
  language: 'pl' | 'en',
): string | null => {
  const languageLabel = language === 'pl'
    ? 'PL'
    : 'EN'

  if (
    translation.title.length < 2 ||
    translation.title.length > 255
  ) {
    return `Tytuł porady (${languageLabel}) musi mieć od 2 do 255 znaków.`
  }

  if (translation.description.length < 2) {
    return `Opis porady (${languageLabel}) musi mieć minimum 2 znaki.`
  }

  return null
}