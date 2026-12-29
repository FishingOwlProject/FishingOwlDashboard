import { getApiUrl } from '../getApiUrl'
import { waterEtiquetteSchema, type WaterEtiquette } from './waterEtiquetteSchema'

export const fetchWaterEtiquetteById = async (
  waterEtiquetteId: number,
  language: WaterEtiquette['language'],
): Promise<WaterEtiquette | null> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/waterEtiquette/${waterEtiquetteId}?language=${language}&publication_status=all`
  )

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error('Failed to fetch eco tip')
  }

  const data = await response.json()

  return waterEtiquetteSchema.parse(data)
}