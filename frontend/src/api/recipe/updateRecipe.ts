import { getApiUrl } from '../getApiUrl'
import type { RecipeTranslationFormValues } from '../../Components/RecipeForm/recipeFormTypes'

export type RecipeUpdatePayload =
  Partial<RecipeTranslationFormValues> & {
    language: 'pl' | 'en'
  }

export const updateRecipe = async (
  recipeId: number,
  recipe: RecipeUpdatePayload,
): Promise<void> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/recipes/${recipeId}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(recipe),
    },
  )

  if (!response.ok) {
    throw new Error('Failed to update recipe')
  }
}