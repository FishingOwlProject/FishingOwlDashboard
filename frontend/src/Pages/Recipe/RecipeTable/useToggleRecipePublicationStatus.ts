import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAlert } from '../../../Components/Alerts/useAlert'
import { togglePublicationStatus } from '../../../Api/recipe/togglePublicationStatus'
import type { Recipe } from '../../../api/recipe/recipeSchema'

export const useToggleRecipePublicationStatus = () => {
  const queryClient = useQueryClient()
  const { alert, showSuccess, showError } = useAlert()

  const mutation = useMutation({
    mutationFn: ({ id, language }: Pick<Recipe, 'id' | 'language'>) =>
      togglePublicationStatus(id, language),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['recipes'],
      })

      showSuccess('Status publikacji przepisu został zmieniony.')
    },

    onError: () => {
      showError(
        'Nie udało się zmienić statusu publikacji przepisu.'
      )
    },
  })

  return {
    mutation,
    alert,
  }
}