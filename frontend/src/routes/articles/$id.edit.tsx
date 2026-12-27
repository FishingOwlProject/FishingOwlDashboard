import { queryOptions, useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { fetchArticleById, type FetchArticleByIdArguments } from '../../api/article/fetchArticleById'
import ArticleEditPage from '../../Pages/Articles/ArticleEditPage';
import ArticleUpdatePageLoading from '../../Pages/Articles/loading/ArticleUpdatePageLoading';

const fetchArticleByIdQueryOptions = ({
  id,
}: FetchArticleByIdArguments) =>
  queryOptions({
    queryKey: ['article', 'id', id],
    queryFn: () =>
      fetchArticleById({
        id,
      }),
  });

export const Route = createFileRoute('/articles/$id/edit')({
  component: RouteComponent,
  pendingComponent: ArticleUpdatePageLoading
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { data: article, isLoading } = useQuery(fetchArticleByIdQueryOptions({ id: Number(id) }))
  
  return (
    <ArticleEditPage 
      article={article}
      isLoading={isLoading}
    />
  )
}
