import Grid from "@mui/material/Grid"
import type { ArticleApiResponse } from "../../../../api/article/ArticleApiTypes"
import ArticlesGridItem from "./ArticlesGridItem"

export type ArticlesListProps = {
  articles: ArticleApiResponse[] | undefined
  openPublicationStatusModal: (article: { id: ArticleApiResponse["id"] }) => void
  openDeleteModal: (article: { id: ArticleApiResponse["id"] }) => void
  openPreviewModal: ({ id }: { id: number }) => void
}

export default function ArticlesGrid({
  articles,
  openPublicationStatusModal,
  openDeleteModal,
  openPreviewModal
}: ArticlesListProps) {
  return (
    <Grid
      container
      spacing={3}
      columns={12}
      sx={{
        alignItems: "stretch",
      }}
    >
      {articles?.map((article) => (
        <ArticlesGridItem
          key={article.id}
          article={article}
          openPublicationStatusModal={openPublicationStatusModal}
          openDeleteModal={openDeleteModal}
          openPreviewModal={openPreviewModal}
        />
      ))}
    </Grid>    
  )
}