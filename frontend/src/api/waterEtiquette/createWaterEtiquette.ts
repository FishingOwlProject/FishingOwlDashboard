import { getApiUrl } from '../getApiUrl'
import {
  waterEtiquetteSchema,
  type WaterEtiquette,
  type WaterEtiquetteCreatePayload,
} from './waterEtiquetteSchema'

export const createWaterEtiquette = async (
  waterEtiquette: WaterEtiquetteCreatePayload,
): Promise<WaterEtiquette> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/waterEtiquette`,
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