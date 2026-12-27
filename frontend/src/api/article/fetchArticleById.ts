import { getApiUrl } from "../getApiUrl"
import type { ArticleApiResponse } from "./ArticleApiTypes"

export type FetchArticleByIdArguments = {
  id: number
}

export const fetchArticleById = async ({ id }: FetchArticleByIdArguments): Promise<ArticleApiResponse> => {
  const endpoint = `${getApiUrl()}/api/v1/articles/${id}?publicationStatus=all&language=all`

  const response = await fetch(endpoint)
  const json = await response.json()

  if(!response.ok) {
    throw new Error(json.details[0].message)
  }

  return json
}