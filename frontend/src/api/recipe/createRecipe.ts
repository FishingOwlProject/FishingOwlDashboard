import { getApiUrl } from '../getApiUrl'
import type { RecipeFormValues } from '../../Components/RecipeForm/recipeFormTypes'

export const createRecipe = async (
  recipe: RecipeFormValues
) => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/recipes`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(recipe),
    }
  )

  if (!response.ok) {
    throw new Error('Failed to create recipe')
  }

  return await response.json()
}