import type { Language } from "../../hooks/useLanguage"
import { getApiUrl } from "../getApiUrl"

export const togglePublicationStatus = async (id: number, language: Language) => {
    const response = await fetch(`${getApiUrl()}/api/v1/fish/${id}/togglePublication?language=${language}`, {
      method: 'PATCH',
    })
  
    if (!response.ok) {
      throw new Error("Something went wrong")
    }  
}