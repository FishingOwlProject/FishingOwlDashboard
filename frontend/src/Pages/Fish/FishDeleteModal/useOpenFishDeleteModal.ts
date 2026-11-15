import { useState } from 'react'

type SelectedFish = {
  id: number
  name: string
}

export const useOpenFishDeleteModal = () => {
  const [selectedFish, setSelectedFish] =
    useState<SelectedFish | null>(null)

  const handleOpen = (fish: SelectedFish) => {
    setSelectedFish(fish)
  }

  const handleClose = () => {
    setSelectedFish(null)
  }

  return {
    open: selectedFish !== null,
    selectedFish,
    handleOpen,
    handleClose,
  }
}