import { getApiUrl } from '../getApiUrl'

export const deleteWaterEtiquette = async (
  waterEtiquetteId: number,
): Promise<void> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/waterEtiquette/${waterEtiquetteId}`,
    {
      method: 'DELETE',
    },
  )

  if (!response.ok) {
    throw new Error('Failed to delete eco tip')
  }
}