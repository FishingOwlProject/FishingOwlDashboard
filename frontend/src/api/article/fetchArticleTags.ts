import { getApiUrl } from '../getApiUrl'

import type {
  ArticleTagApiResponse,
} from '../article/ArticleApiTypes'

export const fetchArticleTags = async (
  language: 'pl' | 'en',
): Promise<ArticleTagApiResponse[]> => {

  const endpoint =
    `${getApiUrl()}/api/v1/articleTags?language=${language}`

  const response = await fetch(endpoint)

  if (!response.ok) {
    throw new Error('Failed to fetch article tags')
  }

  return response.json()
}