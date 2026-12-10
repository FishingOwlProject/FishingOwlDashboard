import { useMutation } from '@tanstack/react-query'
import { useFetchFishById } from '../../../../../hooks/useFetchFishById'
import { useAlert } from '../../../../../Components/Alerts/useAlert'
import { updateFish } from '../../../../../api/fish/updateFish'
import type { Fish } from '../../../../../api/fish/fishSchema'
import { useFishForm } from '../../../../../Components/FishForm/useFishForm'

export const useUpdateFishForm = (fishId: number, language: string) => {
  const { query } = useFetchFishById(fishId, language)
  
  const { data } = query

  const { alert, showSuccess, showError } = useAlert()

  const mutation = useMutation({
    mutationFn: (fish: Fish) => updateFish(fish),

    onSuccess: () => {
      showSuccess('Fish successfully updated')
    },

    onError: (error) => {
      showError(
        error.message?.split(', ')[1] ?? 'Something went wrong'
      )
    },
  })

  const { form } = useFishForm({
    initialValues: data,
    onSubmit: mutation.mutate,
  })

  return {
    data,
    form,
    mutation,
    alert,
  }
}
