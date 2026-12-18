import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAlert } from '../../../Components/Alerts/useAlert'
import { deleteEcoTip } from '../../../Api/ecoTip/deleteEcoTip'

export const useDeleteEcoTip = () => {
  const queryClient = useQueryClient()
  const { alert, showSuccess, showError } = useAlert()

  const mutation = useMutation({
    mutationFn: (id: number) => deleteEcoTip(id),

    onSuccess: async (_, id) => {
      queryClient.removeQueries({
        queryKey: ['ecoTip', id],
      })

      await queryClient.invalidateQueries({
        queryKey: ['ecoTips'],
      })

      showSuccess('Porada ekologiczna została usunięta.')
    },

    onError: () => {
      showError('Nie udało się usunąć porady ekologicznej.')
    },
  })

  return {
    mutation,
    alert,
  }
}