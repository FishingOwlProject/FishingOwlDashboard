import { useState } from "react"

export const useOpenProtectedCatchesTogglePublicationStatusModal = () => {
  const [ modalOpen, setModalOpen] = useState<boolean>(false)

  const handleOpen = () => {
    setModalOpen(true)
  }

  const handleClose = () => {
    setModalOpen(false)
  }

  return {
    modalOpen,
    handleOpen,
    handleClose
  }
}