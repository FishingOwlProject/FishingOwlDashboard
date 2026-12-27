import { getApiUrl } from '../getApiUrl'

import type {
  ArticleApiResponse,
  ArticleCreateRequest,
} from './ArticleApiTypes'

export const createArticle = async (
  articleData: ArticleCreateRequest,
): Promise<ArticleApiResponse> => {
  const endpoint = `${getApiUrl()}/api/v1/articles`

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(articleData),
  })

  if (!response.ok) {
    throw new Error('Failed to create article')
  }

  return response.json()
}