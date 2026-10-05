import type { Language } from "../../hooks/useLanguage"
import { getApiUrl } from "../getApiUrl"

export const fetchFishById = async (language: Language, id: number) => {
  const response = await fetch(`${getApiUrl()}/api/v1/fish/${id}?language=${language}`)
  const json = await response.json()

  if (!response.ok) {
    throw new Error(json.details[0].message)
  }

  return json
}