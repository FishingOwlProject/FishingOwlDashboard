import { useState } from "react"
import type { ArticleApiResponse } from "../../../../api/article/ArticleApiTypes"
import { queryClient } from "../../../../router"
import { useToggleArticlePublicationStatus } from "../../hooks/useToggleArticlePublicationStatus"



export const useArticlesTogglePublicationStatusModal = (
  selectedArticleId: number | null,
  showError: (message: string) => void,
  showSuccess: (message: string) => void,
  setSelectedArticleId: (id: number | null) => void
) => { 
  const { togglePublicationStatusMutation } =
    useToggleArticlePublicationStatus()

  const [ publicationModalOpen, setPublicationModalOpen] = useState<boolean>(false)
  
  const handleOpenPublicationModal = ({ id }: { id: ArticleApiResponse["id"] }) => {
    setSelectedArticleId(id)
    setPublicationModalOpen(true)
  }

  const handleClosePublicationModal = () => {
    setSelectedArticleId(null)
    setPublicationModalOpen(false)
  }

  const handleConfirmPublicationStatus = () => {
    if (selectedArticleId === null) return

    togglePublicationStatusMutation.mutate(
      { id: selectedArticleId },
      {
        onSuccess: async () => {
          await queryClient.invalidateQueries({
            queryKey: ["articles"],
          })
          showSuccess('Udało się zmienić status publikacji')
          handleClosePublicationModal()
        },

        onError: () => {
          showError('Nie udało się zmienić statusu publikacji')
          togglePublicationStatusMutation.reset()
        }
      }
    )
  }

  return {
    togglePublicationStatusMutation,
    publicationModalOpen,
    handleOpenPublicationModal,
    handleClosePublicationModal,
    handleConfirmPublicationStatus
  }
}