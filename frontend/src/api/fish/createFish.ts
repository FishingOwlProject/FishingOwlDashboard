import { getApiUrl } from "../getApiUrl"
import type { Fish } from "./fishSchema"


export const createFish = async (fish: Fish) => {
  const response = await fetch(`${getApiUrl()}/api/v1/fish`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(fish),
  })

  const json = await response.json()

  if (!response.ok) {
    throw new Error(json.details[0].message)
  }

  return json
}
