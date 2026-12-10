import { useMutation } from "@tanstack/react-query"
import { useAlert } from "../../../../../Components/Alerts/useAlert"
import { createFish } from "../../../../../api/fish/createFish"
import { useFishForm } from "../../../../../Components/FishForm/useFishForm"
import type { Fish } from "../../../../../api/fish/fishSchema"

export const useCreateFishForm = () => {
  const { alert, showSuccess, showError } = useAlert()

  const mutation = useMutation({
    mutationFn: (fish: Fish) => createFish(fish),

    onSuccess: () => {
      showSuccess('Ryba została dodana.')
    },

    onError: (error) => {
      showError(
        error.message?.split(', ')[1] ?? 'Coś poszło nie tak.'
      )
    },
  })

  const { form } = useFishForm({
    onSubmit: mutation.mutate,
  })

  return {
    form,
    mutation,
    alert,
  }
}
