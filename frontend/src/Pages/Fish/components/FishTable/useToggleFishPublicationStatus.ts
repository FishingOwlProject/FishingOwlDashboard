import { useMutation, type QueryObserverResult, type RefetchOptions } from "@tanstack/react-query"
import { useAlert } from "../../../../Components/Alerts/useAlert"
import { togglePublicationStatus } from "../../../../api/fish/togglePublicationStatus"
import type { Language } from "../../../../hooks/useLanguage"
import type { Fish } from "../../../../api/fish/fishSchema"

type RefetchFish = (options?: RefetchOptions | undefined) => Promise<QueryObserverResult<Fish[], Error>>

type MutationVariables = {
  id: number
  language: Language
}

export const useToggleFishPublicationStatus = (refetch: RefetchFish) => {
  const { alert, showError, showSuccess } = useAlert()

  const mutation = useMutation<void, Error, MutationVariables>({
    mutationFn: ({id, language}) => togglePublicationStatus(id, language),

    onSuccess: async () => {
      await refetch()
      showSuccess('Zmieniono status publikacji.')
    },
    
   onError: (error) => {
      console.error(error.cause)
      console.error(error.message)
      console.error(error.name)
      console.error(error.stack)



      showError(
        error.message?.split(', ')[1] ?? 'Coś poszło nie tak.'
      )
    },
  })
  
  return {
    mutation,
    alert
  }
}