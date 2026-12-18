import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAlert } from '../../../Components/Alerts/useAlert'
import { togglePublicationStatus } from '../../../Api/ecoTip/togglePublicationStatus'
import type { EcoTip } from '../../../Api/ecoTip/ecoTipSchema'

export const useToggleEcoTipPublicationStatus = () => {
  const queryClient = useQueryClient()
  const { alert, showSuccess, showError } = useAlert()

  const mutation = useMutation({
    mutationFn: ({ id, language }: Pick<EcoTip, 'id' | 'language'>) =>
      togglePublicationStatus(id, language),

    onSuccess: async (_, { id }) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['ecoTips'],
        }),
        queryClient.invalidateQueries({
          queryKey: ['ecoTip', id],
        }),
      ])

      showSuccess('Status publikacji porady został zmieniony.')
    },

    onError: () => {
      showError('Nie udało się zmienić statusu publikacji porady.')
    },
  })

  return {
    mutation,
    alert,
  }
}