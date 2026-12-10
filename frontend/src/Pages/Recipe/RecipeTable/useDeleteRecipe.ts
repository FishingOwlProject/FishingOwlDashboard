import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAlert } from '../../../Components/Alerts/useAlert'
import { deleteRecipe } from '../../../api/recipe/deleteRecipe'

export const useDeleteRecipe = () => {
  const queryClient = useQueryClient()
  const { alert, showSuccess, showError } = useAlert()

  const mutation = useMutation({
    mutationFn: (id: number) => deleteRecipe(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['recipes'],
      })

      showSuccess('Przepis został usunięty.')
    },

    onError: () => {
      showError(
        'Nie udało się usunąć przepisu. Spróbuj ponownie.'
      )
    },
  })

  return {
    mutation,
    alert,
  }
}