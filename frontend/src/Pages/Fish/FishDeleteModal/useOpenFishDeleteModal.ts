import { useState } from "react"

export const useOpenFishDeleteModal = () => {
  const [ open, setOpen ] = useState<boolean>(false)

  const handleClose = () => setOpen(false)

  const handleOpen = () => setOpen(true)

  return {
    open,
    handleClose,
    handleOpen
  }
}