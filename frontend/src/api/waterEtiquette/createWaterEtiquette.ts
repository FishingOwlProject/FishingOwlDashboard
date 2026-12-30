import { authFetch } from '../authFetch'
import {
  waterEtiquetteSchema,
  type WaterEtiquette,
  type WaterEtiquetteCreatePayload,
} from './waterEtiquetteSchema'

export const createWaterEtiquette = async (
  waterEtiquette: WaterEtiquetteCreatePayload,
): Promise<WaterEtiquette> => {
  const endpoint = '/api/v1/waterEtiquette'
  
  const response = await authFetch(
    endpoint,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(waterEtiquette),
    },
  )

  if (!response.ok) {
    throw new Error('Failed to create water etiquette tip')
  }

  const data = await response.json()

  return waterEtiquetteSchema.parse(data)
}