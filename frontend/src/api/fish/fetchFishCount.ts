import { getApiUrl } from '../../Api/getApiUrl'

type FishCountResponse = {
  count: number
}

export const fetchFishCount = async (): Promise<FishCountResponse> => {
  const response = await fetch(`${getApiUrl()}/api/v1/fish/count`)

  if (!response.ok) {
    throw new Error('Nie udało się pobrać liczby ryb.')
  }

  return response.json()
}