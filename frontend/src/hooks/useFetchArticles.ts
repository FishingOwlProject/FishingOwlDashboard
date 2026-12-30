
import { useQuery } from '@tanstack/react-query'
import type { ArticleApiResponse } from '../api/article/ArticleApiTypes'
import { fetchArticles } from '../api/article/fetchArticles'


export const useFetchArticles = () => {
  return useQuery<ArticleApiResponse[]>({
    queryKey: ['articles'],
    queryFn: fetchArticles,
  })
}
