import type { Language } from '../../hooks/useLanguage'
import { getApiUrl } from '../getApiUrl'
import { recipeSchema, type Recipe } from './recipeSchema'

export const fetchRecipes = async (
  language: Language
): Promise<Recipe[]> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/recipes?language=${language}&publication_status=all`
  )

  if (!response.ok) {
    throw new Error('Failed to fetch recipes')
  }

  const data = await response.json()

  return recipeSchema.array().parse(data)
}