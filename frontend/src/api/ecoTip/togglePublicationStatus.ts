import { getApiUrl } from '../getApiUrl'
import type { EcoTip } from './ecoTipSchema'

export const togglePublicationStatus = async (
  ecoTipId: number,
  language: EcoTip['language'],
): Promise<void> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/ecoTips/${ecoTipId}/publication?language=${language}`,
    {
      method: 'PATCH',
    },
  )

  if (!response.ok) {
    throw new Error(
      'Failed to toggle eco tip publication status'
    )
  }
}