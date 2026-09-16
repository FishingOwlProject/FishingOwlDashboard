import { useMutation } from "@tanstack/react-query"
import { useLanguage } from "../../../hooks/useLanguage"
import { getApiUrl } from "../../../api/getApiUrl"
import { useAppForm } from "../../../Components/Form/form"
import { useAlert } from "../../../Components/Alerts/useAlert"
import { fishSchema, type FishSchemaType } from "../../../api/fish/fishSchema"

export const useFishCreateForm = () => {
  const { alert, showSuccess, showError } = useAlert()

  const language  = useLanguage()
    
  const mutation = useMutation({
    mutationFn: async (fish: FishSchemaType) => {
      const response = await fetch(`${getApiUrl()}/api/v1/fish`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(fish),
      })

      const json = await response.json()

      if (!response.ok) {
        throw new Error(json.details[0].message)
      }

      return json
    },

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
      const fish: FishSchemaType = {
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
