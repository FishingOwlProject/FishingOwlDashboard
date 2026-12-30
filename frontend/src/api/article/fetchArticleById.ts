import { authFetch } from '../authFetch'
import type { ArticleApiResponse } from "./ArticleApiTypes"

export type FetchArticleByIdArguments = {
  id: number
}

export const fetchArticleById = async ({ id }: FetchArticleByIdArguments): Promise<ArticleApiResponse> => {
  const endpoint = `/api/v1/articles/admin/${id}?publicationStatus=all&language=all`

  const response = await authFetch(endpoint)
  const json = await response.json()

  if(!response.ok) {
    throw new Error(json.details[0].message)
  }

  return json
}