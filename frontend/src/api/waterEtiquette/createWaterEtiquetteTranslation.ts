import { authFetch } from '../authFetch'
import {
  waterEtiquetteSchema,
  type WaterEtiquette,
  type WaterEtiquetteCreatePayload,
} from './waterEtiquetteSchema'

export const createWaterEtiquetteTranslation = async (
  waterEtiquetteId: number,
  translation: WaterEtiquetteCreatePayload,
): Promise<WaterEtiquette> => {
  const endpoint = `/api/v1/waterEtiquette/${waterEtiquetteId}/translations`
  
  const response = await authFetch(
    endpoint,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(translation),
    },
  )

  if (!response.ok) {
    throw new Error('Failed to create water etiquette translation')
  }

  const data = await response.json()

  return waterEtiquetteSchema.parse(data)
}