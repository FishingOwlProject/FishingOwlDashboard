
import { getApiUrl } from "../getApiUrl"
import type { Fish } from "./fishSchema"
import { fishToFormData } from "./fishToFormData"

export const updateFish = async (fish: Fish) => {
  const formData = fishToFormData(fish)

  console.log([...formData.entries()])

  const response = await fetch(`${getApiUrl()}/api/v1/fish/${fish.id}`, {
    method: 'PUT',
    body: formData,
  })

  const json = await response.json()

  if (!response.ok) {
    throw new Error(
      json.details?.[0]?.message ?? 'Failed to update fish'
    )
  }

  return json
}