import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

import { createRecipe } from '../../../../Api/recipe/createRecipe'
import { useRecipeForm } from '../../../../Components/RecipeForm/useRecipeForm'
import type { RecipeFormValues } from '../../../../Components/RecipeForm/recipeFormTypes'

export const useCreateRecipeForm = () => {
  const queryClient = useQueryClient()

  const [isVisible, setIsVisible] = useState(false)
  const [message, setMessage] = useState('')
  const [severity, setSeverity] = useState<'success' | 'error'>('success')

  const mutation = useMutation({
    mutationFn: (recipe: RecipeFormValues) =>
      createRecipe(recipe),

    onSuccess: async () => {
      setMessage('Przepis został dodany.')
      setSeverity('success')
      setIsVisible(true)

      await queryClient.invalidateQueries({
        queryKey: ['recipes'],
      })

      form.reset()
    },

    onError: () => {
      setMessage('Nie udało się dodać przepisu.')
      setSeverity('error')
      setIsVisible(true)
    },
  })

  const form = useRecipeForm({
    onSubmit: (recipe) => {
      mutation.mutate(recipe)
    },
  }).form

  const alert = {
    isVisible,
    message,
    severity,
    onClose: () => setIsVisible(false),
  }

  return {
    form,
    mutation,
    alert,
  }
}