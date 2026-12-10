import type { SelectedFish } from "../../hooks/useSelectedFish"

export const useOpenFishTogglePublicationStatusModal = (
  selectedFish: SelectedFish | null,
  setSelectedFish: (selectedFish: SelectedFish | null) => void
) => {
  const handleOpen = (fish: SelectedFish) => {
    setSelectedFish(fish)
  }

  const handleClose = () => {
    setSelectedFish(null)
  }

  return {
    open: selectedFish !== null,
    handleOpen,
    handleClose,
  }
}