import { authFetch } from '../authFetch'
import type { WaterEtiquette } from './waterEtiquetteSchema'

export const togglePublicationStatus = async (
  waterEtiquetteId: number,
  language: WaterEtiquette['language'],
): Promise<void> => {
  const url = `/api/v1/waterEtiquette/${waterEtiquetteId}/publication?language=${language}`
  
  const response = await authFetch(
    url,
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