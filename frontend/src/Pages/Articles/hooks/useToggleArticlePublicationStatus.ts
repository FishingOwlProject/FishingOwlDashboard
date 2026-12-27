
import { useMutation } from '@tanstack/react-query'

import { toggleArticlePublicationStatus } from '../../../api/article/toggleArticlePublicationStatus'

export function useToggleArticlePublicationStatus() {
  const togglePublicationStatusMutation = useMutation({
    mutationFn: toggleArticlePublicationStatus,
  })

  return {
    togglePublicationStatusMutation,
  }
}
