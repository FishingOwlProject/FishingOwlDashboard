import { authFetch } from '../authFetch'
import {
  waterEtiquetteSchema,
  type WaterEtiquette,
  type WaterEtiquetteUpdatePayload,
} from './waterEtiquetteSchema'

export const updateWaterEtiquette = async (
  waterEtiquetteId: number,
  waterEtiquette: WaterEtiquetteUpdatePayload,
): Promise<WaterEtiquette> => {
  const endpoint = `/api/v1/waterEtiquette/${waterEtiquetteId}`
  
  const response = await authFetch(
    endpoint,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(waterEtiquette),
    },
  )

  if (!response.ok) {
    throw new Error('Failed to update water etiquette tip')
  }

  const data = await response.json()

  return waterEtiquetteSchema.parse(data)
}