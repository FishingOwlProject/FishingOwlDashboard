import { getApiUrl } from '../getApiUrl'
import {
  ecoTipSchema,
  type EcoTip,
  type EcoTipUpdatePayload,
} from './ecoTipSchema'

export const updateEcoTip = async (
  ecoTipId: number,
  ecoTip: EcoTipUpdatePayload,
): Promise<EcoTip> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/ecoTips/${ecoTipId}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(ecoTip),
    },
  )

  if (!response.ok) {
    throw new Error('Failed to update eco tip')
  }

  const data = await response.json()

  return ecoTipSchema.parse(data)
}