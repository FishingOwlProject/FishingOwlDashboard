import type { Language } from "../../hooks/useLanguage"
import { getApiUrl } from "../../Api/getApiUrl"

import type { FishResponse } from "./fishSchema"

export const fetchFish = async (language: Language): Promise<FishResponse[]> => {
  const url = `${getApiUrl()}/api/v1/fish?language=${language}&publicationStatus=all`

  const response = await fetch(url)
  const json = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(json?.details?.[0]?.message ?? json?.detail?.[0]?.msg ?? json?.detail ?? 'Failed to fetch fish')
  }

  return json
}
