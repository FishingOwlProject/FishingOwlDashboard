import { getApiUrl } from '../getApiUrl'
import type { Recipe } from './recipeSchema'

export const togglePublicationStatus = async (
  id: number,
  language: Recipe['language'],
): Promise<void> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/recipes/${id}/publication?language=${language}`,
    {
      method: 'PATCH',
    },
  )

  if (!response.ok) {
    throw new Error('Failed to toggle recipe publication status')
  }
}