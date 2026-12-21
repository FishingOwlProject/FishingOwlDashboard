import { useMutation, useQueryClient } from '@tanstack/react-query'

import { fishingMethodApi } from '../../../Api/fishingMethod/fishingMethodApi'
import { fishingTechniqueApi } from '../../../Api/fishingTechnique/fishingTechniqueApi'
import { fishingRigApi } from '../../../Api/fishingRig/fishingRigApi'

import { useAlert } from '../../../Components/Alerts/useAlert'

import {
  fishingMethodsQueryKey,
  fishingTechniquesQueryKey,
  fishingRigsQueryKey,
} from './useFetchFishingData'

export type FishingEntityType =
  | 'method'
  | 'technique'
  | 'rig'

const apiMap = {
  method: fishingMethodApi,
  technique: fishingTechniqueApi,
  rig: fishingRigApi,
}

const deleteMessages = {
  method: 'Metoda połowu została usunięta.',
  technique: 'Podmetoda połowu została usunięta.',
  rig: 'Zestaw został usunięty.',
}

export const useFishingActions = (
  type: FishingEntityType,
) => {
  const queryClient = useQueryClient()

  const { alert, showSuccess, showError } = useAlert()

  const api = apiMap[type]

  const invalidateFishingQueries = async () => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: fishingMethodsQueryKey,
      }),
      queryClient.invalidateQueries({
        queryKey: fishingTechniquesQueryKey,
      }),
      queryClient.invalidateQueries({
        queryKey: fishingRigsQueryKey,
      }),
    ])
  }

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.remove(id),

    onSuccess: async () => {
      await invalidateFishingQueries()

      showSuccess(deleteMessages[type])
    },

    onError: (error: Error) => {
      if (
        error.message.includes(
          'Cannot delete a fishing method',
        )
      ) {
        showError(
          'Nie można usunąć metody połowu, do której przypisane są podmetody.',
        )

        return
      }

      showError('Nie udało się usunąć wpisu.')
    },
  })

  const toggleMutation = useMutation({
    mutationFn: ({
        id,
        language,
    }: {
        id: number
        language: 'pl' | 'en'
    }) => api.togglePublication(id, language),

    onSuccess: async () => {
      await invalidateFishingQueries()

      showSuccess('Status publikacji został zmieniony.')
    },

    onError: () => {
      showError(
        'Nie udało się zmienić statusu publikacji.',
      )
    },
  })

  return {
    deleteMutation,
    toggleMutation,
    alert,
  }
}