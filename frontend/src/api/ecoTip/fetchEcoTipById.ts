import { getApiUrl } from '../getApiUrl'
import { ecoTipSchema, type EcoTip } from './ecoTipSchema'

export const fetchEcoTipById = async (
  ecoTipId: number,
  language: EcoTip['language'],
): Promise<EcoTip | null> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/ecoTips/${ecoTipId}?language=${language}&publication_status=all`
  )

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error('Failed to fetch eco tip')
  }

  const data = await response.json()

  return ecoTipSchema.parse(data)
}