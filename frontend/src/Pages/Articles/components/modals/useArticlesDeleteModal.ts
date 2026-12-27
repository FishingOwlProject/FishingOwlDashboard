import { useState } from "react"
import type { ArticleApiResponse } from "../../../../api/article/ArticleApiTypes"
import { queryClient } from "../../../../router"
import { useDeleteArticle } from "../../hooks/useDeleteArticle"


export const useArticlesDeleteModal = (
  selectedArticleId: number | null,
  showError: (message: string) => void,
  showSuccess: (message: string) => void,
  setSelectedArticleId: (id: number | null) => void
) => {  
  const { deleteArticleMutation } = useDeleteArticle()

  const [ deleteModalOpen, setDeleteModalOpen ] = useState<boolean>(false)
  
  const handleOpenDeleteModal = ({ id }: { id: ArticleApiResponse["id"] }) => {
    setSelectedArticleId(id)
    setDeleteModalOpen(true)
  }

  const handleCloseDeleteModal = () => {
    setSelectedArticleId(null)
    setDeleteModalOpen(false)
  }

  const handleConfirmDelete = () => {
    if (selectedArticleId === null) return

    deleteArticleMutation.mutate(
      { id: selectedArticleId },
      {
        onSuccess: async () => {
          await queryClient.invalidateQueries({
            queryKey: ["articles"],
          })
          
          handleCloseDeleteModal()
          showSuccess('Usunięto artykuł')
        },

        onError: () => {
          showError('Nie udało się usunąć artykułu')
        }
      }
    )
  }

  return {
    deleteArticleMutation,
    deleteModalOpen,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleConfirmDelete
  }
}