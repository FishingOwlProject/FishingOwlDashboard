import { getApiUrl } from "../getApiUrl"

export const fetchFishByIdAndLanguage = async (language: string, id: number) => {
  const response = await fetch(`${getApiUrl()}/api/v1/fish/${id}?language=${language}&publicationStatus=all`)
  const json = await response.json()

  if (!response.ok) {
    throw new Error(json.details[0].message)
  }

  return json
}