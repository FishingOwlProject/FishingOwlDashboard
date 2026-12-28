import { getApiUrl } from "../getApiUrl"
import type { Fish, FishResponse } from "./fishSchema"
import { fishToFormData } from "./fishToFormData"

export const createFish = async (fish: Fish): Promise<FishResponse> => {
  const response = await fetch(`${getApiUrl()}/api/v1/fish`, {
    method: 'POST',
    body: fishToFormData(fish),
  })

  const json = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(json?.details?.[0]?.message ?? json?.detail?.[0]?.msg ?? json?.detail ?? 'Failed to create fish')
  }

  return json
}
