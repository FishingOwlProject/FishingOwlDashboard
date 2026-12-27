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
import { Stack } from "@mui/material"

export type ArticlesPageProps = {
  articles: ArticleApiResponse[] | undefined
  isLoading: boolean
}

export type ArticlesModalType = 'delete' | 'publication'

export default function ArticlesPage({ articles, isLoading }: ArticlesPageProps) {
  const [ selectedArticleId, setSelectedArticleId ] =
    useState<ArticleApiResponse["id"] | null>(null)
  
  const { alert, showError, showSuccess } = useAlert()
  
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

  if(isLoading) {
    return <ArticlesPageLoading />
  }

  return (
    <>
    <Stack
      direction='row'
      spacing={2}
    >
     <ButtonLink
        to='/articles/create'
        variant="contained"
        size="large"
        color="primary"
        sx={{
          marginLeft: 'auto'
        }}
      >
        Utwórz artykuł
      </ButtonLink>
      

    </Stack>
      <ArticlesGrid
        articles={articles}
        openPublicationStatusModal={handleOpenPublicationModal}
        openDeleteModal={handleOpenDeleteModal} 
      />
      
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

      <CustomAlert
        {...alert}
      />
    </>
  )
}