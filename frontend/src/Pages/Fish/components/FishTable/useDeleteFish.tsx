import { useMutation, type QueryObserverResult, type RefetchOptions } from "@tanstack/react-query"
import { useAlert } from "../../../../Components/Alerts/useAlert"
import { deleteFish } from "../../../../api/fish/deleteFish"
import type { Fish } from "../../../../api/fish/fishSchema"


type RefetchFish = (options?: RefetchOptions | undefined) => Promise<QueryObserverResult<Fish[], Error>>

export const useDeleteFish = (refetch: RefetchFish) => {
  const { alert, showError, showSuccess } = useAlert()

  const mutation = useMutation({
    mutationFn: (id: number) => deleteFish(id),

    onSuccess: async () => {
      await refetch()
      showSuccess('Ryba została usunięta.')
    },
    
   onError: (error) => {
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