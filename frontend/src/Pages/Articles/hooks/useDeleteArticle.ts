
import { useMutation } from '@tanstack/react-query'

import { deleteArticle } from '../../../api/article/deleteArticle'

export function useDeleteArticle() {
  const deleteArticleMutation = useMutation({
    mutationFn: deleteArticle,
  })

  return {
    deleteArticleMutation,
  }
}
