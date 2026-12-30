import type { Language } from '../../hooks/useLanguage'
import { authFetch } from '../authFetch'
import { waterEtiquetteSchema, type WaterEtiquette } from './waterEtiquetteSchema'

export const fetchWaterEtiquette = async (
  language: Language,
): Promise<WaterEtiquette[]> => {
  const endpoint = `/api/v1/waterEtiquette/admin?language=${language}`
  
  const response = await authFetch(
    endpoint
  )

  if (!response.ok) {
    throw new Error('Failed to fetch water etiquette tip')
  }

  const data = await response.json()

  return waterEtiquetteSchema.array().parse(data)
}