import { getApiUrl } from '../getApiUrl'
import type { WaterEtiquette } from './waterEtiquetteSchema'

export const togglePublicationStatus = async (
  waterEtiquetteId: number,
  language: WaterEtiquette['language'],
): Promise<void> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/waterEtiquette/${waterEtiquetteId}/publication?language=${language}`,
    {
      method: 'PATCH',
    },
  )

  if (!response.ok) {
    throw new Error(
      'Failed to toggle eco tip publication status'
    )
  }
}