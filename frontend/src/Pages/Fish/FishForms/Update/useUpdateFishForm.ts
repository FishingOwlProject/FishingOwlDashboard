import { useMutation } from '@tanstack/react-query'
import { useAlert } from '../../../../Components/Alerts/useAlert'
import { useFishForm } from '../../../../Components/FishForm/useFishForm'
import { updateFish } from '../../../../api/fish/updateFish'
import type { Fish } from '../../../../api/fish/fishSchema'
import { useFetchFishById } from '../../../../hooks/useFetchFishById'

export const useUpdateFishForm = (fishId: number) => {
  const { query, language } = useFetchFishById(fishId)
  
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
    language,
    form,
    mutation,
    alert,
  }
}
