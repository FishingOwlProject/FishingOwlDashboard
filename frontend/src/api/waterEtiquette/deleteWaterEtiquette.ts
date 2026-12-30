import { authFetch } from '../authFetch'

export const deleteWaterEtiquette = async (
  waterEtiquetteId: number,
): Promise<void> => {
  const endpoint = `/api/v1/waterEtiquette/${waterEtiquetteId}`

  const response = await authFetch(
    endpoint,
    {
      method: 'DELETE',
    },
  )

  if (!response.ok) {
    throw new Error('Failed to delete eco tip')
  }
}