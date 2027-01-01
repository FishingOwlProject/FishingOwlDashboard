import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'

import { useAlert } from '../../../../../Components/Alerts/useAlert'

import { createArticle } from '../../../../../api/article/createArticle'
import { articleCreateSchema } from '../../../../../api/article/ArticleSchemas'
import type { ArticleCreateFormValues } from '../../../../../api/article/ArticleSchemas'

export const useArticleCreateForm = () => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const { alert, showError, showSuccess } = useAlert()

  const mutation = useMutation({
    mutationFn: createArticle,

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['articles'],
        }),
        queryClient.invalidateQueries({
          queryKey: ['articleTags'],
        }),
      ])

      
      showSuccess('Pomyślnie utworzono artykuł')
      setTimeout(() => {
        navigate({
          to: '/articles',
        })
      }, 2000)
    },

    onError: () => {
       setTimeout(() => {
        navigate({
          to: '/articles',
        })
      }, 2000)
      
      showError(
        'Nie udało się utworzyć artykułu. Spróbuj ponownie.',
      )
    },
  })

  const submitArticle = async (values: ArticleCreateFormValues) => {
    const result = articleCreateSchema.safeParse(values)

    if (!result.success) {
      showError(result.error.issues[0]?.message ?? 'Sprawdź poprawność formularza.')
      return
    }

    await mutation.mutateAsync(result.data)
  }

  return {
    mutation,
    alert,
    submitArticle,
  }
}
