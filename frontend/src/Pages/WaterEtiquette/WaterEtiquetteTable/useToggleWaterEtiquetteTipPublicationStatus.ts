import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAlert } from '../../../Components/Alerts/useAlert'
import type { WaterEtiquette } from '../../../api/waterEtiquette/waterEtiquetteSchema'
import { togglePublicationStatus } from '../../../api/waterEtiquette/togglePublicationStatus'

export const useToggleWaterEtiquetteTipPublicationStatus = () => {
  const queryClient = useQueryClient()
  const { alert, showSuccess, showError } = useAlert()

  const mutation = useMutation({
    mutationFn: ({ id, language }: Pick<WaterEtiquette, 'id' | 'language'>) =>
      togglePublicationStatus(id, language),

    onSuccess: async (_, { id }) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['waterEtiquette'],
        }),
        queryClient.invalidateQueries({
          queryKey: ['waterEtiquette', id],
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