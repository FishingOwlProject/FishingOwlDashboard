import type { Language } from '../../hooks/useLanguage'
import { getApiUrl } from '../getApiUrl'
import { ecoTipSchema, type EcoTip } from './ecoTipSchema'

export const fetchEcoTips = async (
  language: Language,
): Promise<EcoTip[]> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/ecoTips?language=${language}&publication_status=all`
  )

  if (!response.ok) {
    throw new Error('Failed to fetch eco tips')
  }

  const data = await response.json()

  return ecoTipSchema.array().parse(data)
}