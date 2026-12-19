import { getApiUrl } from '../getApiUrl'
import {
  ecoTipSchema,
  type EcoTip,
  type EcoTipCreatePayload,
} from './ecoTipSchema'

export const createEcoTip = async (
  ecoTip: EcoTipCreatePayload,
): Promise<EcoTip> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/ecoTips`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(ecoTip),
    },
  )

  if (!response.ok) {
    throw new Error('Failed to create eco tip')
  }

  const data = await response.json()

  return ecoTipSchema.parse(data)
}