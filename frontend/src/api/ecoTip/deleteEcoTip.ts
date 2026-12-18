import { getApiUrl } from '../getApiUrl'

export const deleteEcoTip = async (
  ecoTipId: number,
): Promise<void> => {
  const response = await fetch(
    `${getApiUrl()}/api/v1/ecoTips/${ecoTipId}`,
    {
      method: 'DELETE',
    },
  )

  if (!response.ok) {
    throw new Error('Failed to delete eco tip')
  }
}