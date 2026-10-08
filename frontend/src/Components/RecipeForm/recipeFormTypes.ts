export type RecipeFormValues = {
  pl: {
    name: string
    content: string
  }
  en: {
    name: string
    content: string
  }
}

export const defaultRecipeValues: RecipeFormValues = {
  pl: {
    name: '',
    content: '',
  },
  en: {
    name: '',
    content: '',
  },
}