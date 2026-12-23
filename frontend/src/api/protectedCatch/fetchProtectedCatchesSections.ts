import { getApiUrl } from "../getApiUrl"
import type { ProtectedCatchApiResponse } from "./ProtectedCatchApiResponse"

export const fetchProtectedCatchesSections = async (): Promise<ProtectedCatchApiResponse[]> => {
  const endpoint = `${getApiUrl()}/api/v1/protectedCatches?language=all&publicationStatus=all`

  const response = await fetch(endpoint)

  if(!response.ok) {
    throw new Error('Something went wrong while fetchin protectedCatches')
  }

  return await response.json()
}