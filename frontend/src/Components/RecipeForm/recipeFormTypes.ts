export const recipeSectionFields = [
  'fish',
  'ingredients',
  'preparation',
  'how_to_use',
] as const

export type RecipeTranslationFormValues = {
  name: string
  content: string
  fish: string
  ingredients: string
  preparation: string
  how_to_use: string
}

export type RecipeFormValues = {
  pl: RecipeTranslationFormValues
  en: RecipeTranslationFormValues
}

const emptyTranslation: RecipeTranslationFormValues = {
  name: '',
  content: '',
  fish: '',
  ingredients: '',
  preparation: '',
  how_to_use: '',
}

export const defaultRecipeValues: RecipeFormValues = {
  pl: { ...emptyTranslation },
  en: { ...emptyTranslation },
}