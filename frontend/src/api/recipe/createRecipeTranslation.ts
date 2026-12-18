import { getApiUrl } from '../getApiUrl'
import { recipeSchema, type Recipe } from './recipeSchema'
import type { RecipeCreatePayload } from './createRecipe'

export const createRecipeTranslation = async (
  recipeId: number,
  translation: RecipeCreatePayload,
): Promise<Recipe> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/recipes/${recipeId}/translations`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(translation),
    },
  )

  if (!response.ok) {
    throw new Error('Failed to create recipe translation')
  }

  const data = await response.json()

  return recipeSchema.parse(data)
}