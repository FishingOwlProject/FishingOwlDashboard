import { useMutation } from "@tanstack/react-query"
import { useLanguage } from "../../../hooks/useLanguage"
import { fishCreateSchema, type fishCreateQuery } from "../../../api/fish/fishCreateSchema"
import { getApiUrl } from "../../../api/getApiUrl"
import { useAppForm } from "../../../Components/Form/form"

export const useFishCreateForm = () => {
  const language  = useLanguage()
    
  const mutation = useMutation({
    mutationFn: async (fish: fishCreateQuery) => {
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
      onSubmit: fishCreateSchema,
    },
  
    onSubmit: async ({ value }) => {
      const fish: fishCreateQuery = {
        ...value,
        language: language
      }

      mutation.mutate(fish)
    },
  })

  return {
    form,
    mutation,
  }
}
