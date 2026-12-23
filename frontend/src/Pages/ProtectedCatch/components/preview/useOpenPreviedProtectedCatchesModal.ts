import { useState } from "react"

export const useOpenPreviedProtectedCatchesModal = () => {
  const [ previewOpen, setPreviewOpen ] = useState<boolean>(false)
  
  const handleOpenPreview = () => {
    setPreviewOpen(true)
  }

  const handleClosePreview = () => {
    setPreviewOpen(false)
  }

  return {
    previewOpen,
    handleOpenPreview,
    handleClosePreview
  }
}