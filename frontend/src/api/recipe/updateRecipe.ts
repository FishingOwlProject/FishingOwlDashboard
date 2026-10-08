import { getApiUrl } from '../getApiUrl'

export type RecipeTranslationUpdate = {
  name?: string
  content?: string
}

export type RecipeUpdatePayload = {
  pl?: RecipeTranslationUpdate
  en?: RecipeTranslationUpdate
}

export const updateRecipe = async (
  recipeId: number,
  recipe: RecipeUpdatePayload
) => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/recipes/${recipeId}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(recipe),
    }
  )

  if (!response.ok) {
    throw new Error('Failed to update recipe')
  }

  return await response.json()
}