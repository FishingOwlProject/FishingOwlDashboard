import { useState } from 'react'
import type { Recipe } from '../../../api/recipe/recipeSchema'

export const useOpenRecipeTogglePublicationStatusModal = () => {
  const [selectedRecipe, setSelectedRecipe] =
    useState<Recipe | null>(null)

  const handleOpen = (recipe: Recipe) => {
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