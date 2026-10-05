import { getApiUrl } from "../getApiUrl";
import type { Fish } from "./fishSchema";

export const updateFish = async (fish: Fish) => {  
  const response = await fetch(`${getApiUrl()}/api/v1/fish/${fish.id}`, {
    method: 'PUT',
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