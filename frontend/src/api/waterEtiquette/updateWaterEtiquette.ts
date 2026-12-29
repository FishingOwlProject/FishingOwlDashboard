import { getApiUrl } from '../getApiUrl'
import {
  waterEtiquetteSchema,
  type WaterEtiquette,
  type WaterEtiquetteUpdatePayload,
} from './waterEtiquetteSchema'

export const updateWaterEtiquette = async (
  waterEtiquetteId: number,
  waterEtiquette: WaterEtiquetteUpdatePayload,
): Promise<WaterEtiquette> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/waterEtiquette/${waterEtiquetteId}`,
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