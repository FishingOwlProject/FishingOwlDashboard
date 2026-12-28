import { getApiUrl } from "../getApiUrl"
import type { Fish, FishResponse } from "./fishSchema"
import { fishToFormData } from "./fishToFormData"

export const updateFish = async (fish: Fish): Promise<FishResponse> => {
  const response = await fetch(`${getApiUrl()}/api/v1/fish/${fish.id}`, {
    method: 'PUT',
    body: fishToFormData(fish),
  })

  const json = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(json?.details?.[0]?.message ?? json?.detail?.[0]?.msg ?? json?.detail ?? 'Failed to update fish')
  }

  return json
}
