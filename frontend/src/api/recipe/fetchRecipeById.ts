import { getApiUrl } from '../getApiUrl'

export type RecipeTranslation = {
  name: string | null
  content: string | null
  fish: string | null
  ingredients: string | null
  preparation: string | null
  how_to_use: string | null
}

export type RecipeById = {
  id: number
  pl: RecipeTranslation
  en: RecipeTranslation
}

export const fetchRecipeById = async (
  recipeId: number
): Promise<RecipeById> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/recipes/${recipeId}`
  )

  if (!response.ok) {
    throw new Error('Failed to fetch recipe')
  }

  return await response.json()
}