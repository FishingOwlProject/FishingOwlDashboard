import { useState } from "react"
import type { ArticleApiResponse } from "../../../../api/article/ArticleApiTypes"

export function useArticlesPreviewModal(articles: ArticleApiResponse[] | undefined) {
  const [previewArticleId, setPreviewArticleId] =
    useState<ArticleApiResponse["id"] | null>(null)
  const [previewModalOpen, setPreviewModalOpen] = useState(false)

  const previewArticle = articles?.find((article) => article.id === previewArticleId)

  const handleOpenPreviewModal = ({ id }: { id: ArticleApiResponse["id"] }) => {
    setPreviewArticleId(id)
    setPreviewModalOpen(true)
  }

  const handleClosePreviewModal = () => setPreviewModalOpen(false)

  return {
    previewArticle,
    previewModalOpen,
    handleOpenPreviewModal,
    handleClosePreviewModal,
  }
}