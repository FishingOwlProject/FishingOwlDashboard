import { useState } from "react"
import type { ArticleApiResponse } from "../../api/article/ArticleApiTypes"
import ArticlesTogglePublicationStatusModal from "./components/modals/ArticlesTogglePublicationStatusModal"
import { useArticlesTogglePublicationStatusModal } from "./components/modals/useArticlesTogglePublicationStatusModal"
import { useArticlesDeleteModal } from "./components/modals/useArticlesDeleteModal"
import ArticlesDeleteModal from "./components/modals/ArticlesDeleteModal"
import ArticlesGrid from "./components/articlesGrid/ArticlesGrid"
import CustomAlert from "../../Components/Alerts/CustomAlert"
import { useAlert } from "../../Components/Alerts/useAlert"
import ArticlesPageLoading from "./loading/ArticlesPageLoading"
import { ButtonLink } from "../../Components/Links/ButtonLink"
import { Box, Stack, Typography } from "@mui/material"
import PageLayout from "../../Components/Page/PageLayout"
import { primaryActionSx } from "../../Components/Page/styles"
import { useArticlesFilters } from "./hooks/useArticlesFilters"
import ArticlesFilters, { ARTICLES_PANEL_ID, getArticlesTabId } from "./components/ArticlesFilters"
import { Add } from "@mui/icons-material"
import ArticlePreviewModal from "./components/preview/ArticlePreviewModal"
import { useArticlesPreviewModal } from "./components/preview/useArticlesPreviewModal"

export type ArticlesPageProps = {
  articles: ArticleApiResponse[] | undefined
  isLoading: boolean
}

export type ArticlesModalType = 'delete' | 'publication'

export default function ArticlesPage({ articles, isLoading }: ArticlesPageProps) {
  const [ selectedArticleId, setSelectedArticleId ] =
    useState<ArticleApiResponse["id"] | null>(null)
  
  const { alert, showError, showSuccess } = useAlert()

  const { filteredArticles, availableTags, filtersProps } =
    useArticlesFilters(articles)
  
  const { 
    handleClosePublicationModal, 
    handleConfirmPublicationStatus, 
    handleOpenPublicationModal, 
    togglePublicationStatusMutation,
    publicationModalOpen
  } = useArticlesTogglePublicationStatusModal(
    selectedArticleId,
    showError,
    showSuccess,
    setSelectedArticleId,
  )

  const {
    deleteArticleMutation,
    deleteModalOpen,
    handleCloseDeleteModal,
    handleOpenDeleteModal,
    handleConfirmDelete,
  } = useArticlesDeleteModal(
    selectedArticleId,
    showError,
    showSuccess,
    setSelectedArticleId
  )

    const {
      previewArticle,
      previewModalOpen,
      handleOpenPreviewModal,
      handleClosePreviewModal,
    } = useArticlesPreviewModal(articles)

  if(isLoading) {
    return <ArticlesPageLoading />
  }

  const hasNoMatches = !!articles?.length && filteredArticles?.length === 0

  return (
    <PageLayout
      title="Zarządzanie artykułami"
      description="Dodawaj, edytuj i zarządzaj artykułami."
    >
      <Stack spacing={5}>
        <ButtonLink
          to='/articles/create'
          variant="contained"
          size="large"
          startIcon={<Add />}
          sx={{ ...primaryActionSx, maxWidth: 'fit-content', alignSelf: 'center' }}
        >
          Utwórz artykuł
        </ButtonLink>

        <ArticlesFilters
          {...filtersProps}
          availableTags={availableTags}
        />
      </Stack>

      <Box
        role="tabpanel"
        id={ARTICLES_PANEL_ID}
        aria-labelledby={getArticlesTabId(filtersProps.language)}
        sx={{ pb: 8 }}
      >
        {hasNoMatches ? (
          <Typography align="center" color="text.secondary">
            Brak artykułów spełniających kryteria.
          </Typography>
        ) : (
          <ArticlesGrid
            articles={filteredArticles}
            openPublicationStatusModal={handleOpenPublicationModal}
            openDeleteModal={handleOpenDeleteModal}
            openPreviewModal={handleOpenPreviewModal}
          />
        )}
      </Box>

      <ArticlesTogglePublicationStatusModal
        handleConfirm={handleConfirmPublicationStatus}
        handleCancel={handleClosePublicationModal}
        isUpdating={togglePublicationStatusMutation.isPending}
        open={publicationModalOpen}
      />

      <ArticlesDeleteModal 
        handleConfirm={handleConfirmDelete}
        handleCancel={handleCloseDeleteModal}
        isUpdating={deleteArticleMutation.isPending}
        open={deleteModalOpen}
      />
      {previewArticle && (
        <ArticlePreviewModal
          article={previewArticle}
          open={previewModalOpen}
          handleClose={handleClosePreviewModal}
        />
      )}
      
      <CustomAlert
        {...alert}
      />
    </PageLayout>
  )
}