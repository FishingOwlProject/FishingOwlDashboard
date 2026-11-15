import { useState } from 'react'

type SelectedRecipe = {
  id: number
  name: string
}

export const useOpenRecipeDeleteModal = () => {
  const [selectedRecipe, setSelectedRecipe] =
    useState<SelectedRecipe | null>(null)

  const handleOpen = (recipe: SelectedRecipe) => {
    setSelectedRecipe(recipe)
  }

  const handleClose = () => {
    setSelectedRecipe(null)
  }

  return {
    open: selectedRecipe !== null,
    selectedRecipe,
    handleOpen,
    handleClose,
  }
}