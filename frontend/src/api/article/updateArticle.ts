import { authFetch } from "../authFetch"
import type { ArticleApiResponse, ArticleUpdateRequest } from "./ArticleApiTypes"

export const updateArticle = async (
  id: number,
  articleData: ArticleUpdateRequest,
): Promise<ArticleApiResponse> => {

  const endpoint = `/api/v1/articles/${id}`
  const requestData = JSON.stringify(articleData)
  
  const response = await authFetch(endpoint, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: requestData
    
  })

  if(!response.ok) {
    throw new Error('Something went wrong')
  }

  const json = await response.json()
  
  return json
}