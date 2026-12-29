export type WaterEtiquetteTranslationFormValues = {
  title: string
  description: string
}

export type WaterEtiquetteFormValues = {
  pl: WaterEtiquetteTranslationFormValues
  en: WaterEtiquetteTranslationFormValues
}

const emptyTranslation: WaterEtiquetteTranslationFormValues = {
  title: '',
  description: '',
}

export const defaultWaterEtiquetteValues: WaterEtiquetteFormValues = {
  pl: { ...emptyTranslation },
  en: { ...emptyTranslation },
}