import { useMutation } from "@tanstack/react-query"
import { useAlert } from "../../../../Components/Alerts/useAlert"
import { useFishForm } from "../../../../Components/FishForm/useFishForm"
import { createFish } from "../../../../api/fish/createFish"
import type { Fish } from "../../../../api/fish/fishSchema"

export const useCreateFishForm = () => {
  const { alert, showSuccess, showError } = useAlert()

  const mutation = useMutation({
    mutationFn: (fish: Fish) => createFish(fish),

    onSuccess: () => {
      showSuccess('Fish successfully created')
    },

    onError: (error) => {
      showError(
        error.message?.split(', ')[1] ?? 'Something went wrong'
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
