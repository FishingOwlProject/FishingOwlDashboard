import { getApiUrl } from "../../Api/getApiUrl"
import type { ArticleApiResponse } from "./ArticleApiTypes"

export const fetchArticles = async (): Promise<ArticleApiResponse[]> => {
  const endpoint = `${getApiUrl()}/api/v1/articles?publicationStatus=all&language=all`

  const response = await fetch(endpoint)
  const json = await response.json()

  if(!response.ok) {
    throw new Error(json.details[0].message)
  }

  return json
}