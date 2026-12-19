import { getApiUrl } from '../getApiUrl'
import { recipeSchema, type Recipe } from './recipeSchema'
import type { RecipeTranslationFormValues } from '../../Components/RecipeForm/recipeFormTypes'

export type RecipeCreatePayload = RecipeTranslationFormValues & {
  language: 'pl' | 'en'
}

export const createRecipe = async (
  recipe: RecipeCreatePayload,
): Promise<Recipe> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/recipes`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(recipe),
    },
  )

  if (!response.ok) {
    throw new Error('Failed to create recipe')
  }

  const data = await response.json()

  return recipeSchema.parse(data)
}