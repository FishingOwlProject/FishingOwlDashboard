import { getApiUrl } from '../getApiUrl'
import { recipeSchema, type Recipe } from './recipeSchema'

export const fetchRecipeById = async (
  recipeId: number,
  language: 'pl' | 'en',
): Promise<Recipe | null> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/recipes/${recipeId}?language=${language}`
  )

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error('Failed to fetch recipe')
  }

  const data = await response.json()

  return recipeSchema.parse(data)
}