import { useState } from "react"

export const useIsOpen = () => {
  const [ isOpen, setIsOpen ] = useState<boolean>(false)

  const close = () => {
    setIsOpen(false)
  }

  const open = () => {
    setIsOpen(true)
  }
  
  return {
    isOpen,
    setIsOpen,
    close,
    open
  }
}