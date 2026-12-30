import { authFetch } from '../authFetch'
import { waterEtiquetteSchema, type WaterEtiquette } from './waterEtiquetteSchema'

export const fetchWaterEtiquetteById = async (
  waterEtiquetteId: number,
  language: WaterEtiquette['language'],
): Promise<WaterEtiquette | null> => {
  const endpoint = `/api/v1/waterEtiquette/admin/${waterEtiquetteId}?language=${language}`
  
  const response = await authFetch(
    endpoint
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