import type { Language } from '../../hooks/useLanguage'
import { getApiUrl } from '../getApiUrl'
import { waterEtiquetteSchema, type WaterEtiquette } from './waterEtiquetteSchema'

export const fetchWaterEtiquette = async (
  language: Language,
): Promise<WaterEtiquette[]> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/waterEtiquette?language=${language}&publication_status=all`
  )

  if (!response.ok) {
    throw new Error('Failed to fetch water etiquette tip')
  }

  const data = await response.json()

  return waterEtiquetteSchema.array().parse(data)
}