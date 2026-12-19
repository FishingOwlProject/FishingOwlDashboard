export type EcoTipTranslationFormValues = {
  title: string
  description: string
}

export type EcoTipFormValues = {
  pl: EcoTipTranslationFormValues
  en: EcoTipTranslationFormValues
}

const emptyTranslation: EcoTipTranslationFormValues = {
  title: '',
  description: '',
}

export const defaultEcoTipValues: EcoTipFormValues = {
  pl: { ...emptyTranslation },
  en: { ...emptyTranslation },
}