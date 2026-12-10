import type { Language } from "../../hooks/useLanguage"
import { getApiUrl } from "../getApiUrl"

export const fetchFish = async (language: Language) => {
  const url = `${getApiUrl()}/api/v1/fish?language=${language}&publicationStatus=all`
  
  const response = await fetch(url)
  const json = await response.json()

  if (!response.ok) {
    throw new Error(json.details[0].message)
  }

  return json
}