import type { Language } from "../../hooks/useLanguage"
import { getApiUrl } from "../getApiUrl"

export type DeleteProtectedCatchSectionArguments = {
  id: number
  language: Language
}

export const deleteProtectedCatchesSection = async ({
  id,
  language
}: DeleteProtectedCatchSectionArguments) => {
  const endpoint = `${getApiUrl()}/api/v1/protectedCatches/${id}?language=${language}` 
  
  const response = await fetch(endpoint, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json'
    }
  })

  if(!response.ok) {
    throw new Error('Something went wrong')
  }
}
