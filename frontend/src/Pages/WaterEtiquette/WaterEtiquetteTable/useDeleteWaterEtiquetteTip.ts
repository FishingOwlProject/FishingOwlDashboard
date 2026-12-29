import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAlert } from '../../../Components/Alerts/useAlert'
import { deleteWaterEtiquette } from '../../../api/waterEtiquette/deleteWaterEtiquette'

export const useDeleteWaterEtiquetteTip = () => {
  const queryClient = useQueryClient()
  const { alert, showSuccess, showError } = useAlert()

  const mutation = useMutation({
    mutationFn: (id: number) => deleteWaterEtiquette(id),

    onSuccess: async (_, id) => {
      queryClient.removeQueries({
        queryKey: ['waterEtiquette', id],
      })

      await queryClient.invalidateQueries({
        queryKey: ['waterEtiquette'],
      })

      showSuccess('Porada została usunięta.')
    },

    onError: () => {
      showError('Nie udało się usunąć porady.')
    },
  })

  return {
    mutation,
    alert,
  }
}