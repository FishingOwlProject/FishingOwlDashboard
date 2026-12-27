import { createFileRoute } from '@tanstack/react-router'
import CreateArticlePage from '../../Pages/Articles/ArticleCreatePage'
import CreateArticlePageLoading from '../../Pages/Articles/loading/CreateArticlePageLoading'

export const Route = createFileRoute('/articles/create')({
  component: RouteComponent,
  pendingComponent: CreateArticlePageLoading
})

function RouteComponent() {
  return (
    <CreateArticlePage />
  )
}
