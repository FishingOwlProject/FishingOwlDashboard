import { queryOptions, useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { fetchArticles } from '../../api/article/fetchArticles'
import ArticlesPage from '../../Pages/Articles/ArticlesPage'

const fetchArticlesQueryOptions = queryOptions({
  queryKey: ['articles'],
  queryFn: () => fetchArticles()
})

export const Route = createFileRoute('/articles/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data: articles, isLoading } = useQuery(fetchArticlesQueryOptions)
  
  return (
    <ArticlesPage 
      articles={articles}
      isLoading={isLoading}
    />
  )
}
