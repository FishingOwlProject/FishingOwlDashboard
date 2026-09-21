import { useMutation } from "@tanstack/react-query"
import { useLanguage } from "../../../hooks/useLanguage"
import { useAppForm } from "../../../Components/Form/form"
import { useAlert } from "../../../Components/Alerts/useAlert"
import { fishSchema, type Fish } from "../../../api/fish/fishSchema"
import { createFish } from "../../../api/fish/createFish"

export const useFishCreateForm = () => {
  const { alert, showSuccess, showError } = useAlert()

  const language  = useLanguage()
    
  const mutation = useMutation({
    mutationFn: (fish: Fish) => createFish(fish),

    onSuccess: () => {
      showSuccess('Successfully created fish')
    },

    onError: (error) => {
      showError(
        error.message?.split(', ')[1] ?? 'Something went wrong'
      )
    },
  })
  
  const form = useAppForm({
    defaultValues: {
      name: '',
      minProtectionLength: 0,
      maxProtectionLength: 0,
      description: '',
      appearance: '',
      feedingPlaces: '',
      preferences: '',
      handling: '',
      isEndangered: false,
      language: 'pl'
    },
  
    validators: {
      onSubmit: fishSchema,
    },
  
    onSubmit: async ({ value }) => {
      const fish: Fish = {
        ...value,
        language: language
      }

      mutation.mutate(fish)
    },
  })

  return {
    form,
    mutation,
    alert
  }
}
