import type { ArticleApiResponse } from "../../../../api/article/ArticleApiTypes"
import CardGrid from "../../../../Components/Page/CardGrid"
import ArticlesGridItem from "./ArticlesGridItem"

export type ArticlesListProps = {
  articles: ArticleApiResponse[] | undefined
  openPublicationStatusModal: (article: { id: ArticleApiResponse["id"] }) => void
  openDeleteModal: (article: { id: ArticleApiResponse["id"] }) => void
  openPreviewModal: ({ id }: { id: number }) => void
}

export default function ArticlesGrid({ articles, ...handlers }: ArticlesListProps) {
  return (
    <CardGrid>
      {articles?.map((article) => (
        <ArticlesGridItem key={article.id} article={article} {...handlers} />
      ))}
    </CardGrid>
  )
}
