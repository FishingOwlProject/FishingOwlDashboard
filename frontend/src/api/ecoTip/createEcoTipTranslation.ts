import { getApiUrl } from '../getApiUrl'
import {
  ecoTipSchema,
  type EcoTip,
  type EcoTipCreatePayload,
} from './ecoTipSchema'

export const createEcoTipTranslation = async (
  ecoTipId: number,
  translation: EcoTipCreatePayload,
): Promise<EcoTip> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/ecoTips/${ecoTipId}/translations`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(translation),
    },
  )

  if (!response.ok) {
    throw new Error('Failed to create eco tip translation')
  }

  const data = await response.json()

  return ecoTipSchema.parse(data)
}