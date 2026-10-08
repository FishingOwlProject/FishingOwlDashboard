import { getApiUrl } from '../getApiUrl'

export const deleteRecipe = async (
  recipeId: number
): Promise<void> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/recipes/${recipeId}`,
    {
      method: 'DELETE',
    }
  )

  if (!response.ok) {
    throw new Error('Failed to delete recipe')
  }
}