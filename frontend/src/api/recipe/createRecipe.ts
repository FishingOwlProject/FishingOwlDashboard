import { getApiUrl } from '../getApiUrl'
import type { RecipeFormValues } from '../../Components/RecipeForm/recipeFormTypes'

export const createRecipe = async (
  recipe: RecipeFormValues
) => {
  const payload = {
    pl: { ...recipe.pl, content: recipe.pl.content || undefined },
    en: { ...recipe.en, content: recipe.en.content || undefined },
  }
  const response = await fetch(
    `${getApiUrl()}/api/v1/recipes`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    }
  )

  if (!response.ok) {
    throw new Error('Failed to create recipe')
  }

  return await response.json()
}