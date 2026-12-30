import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'

import type { ArticleUpdateRequest } from '../../../../../api/article/ArticleApiTypes'
import { useAlert } from '../../../../../Components/Alerts/useAlert'
import { updateArticle } from '../../../../../api/article/updateArticle'
import { queryClient } from '../../../../../router'
import { articleUpdateSchema } from '../../../../../api/article/ArticleSchemas'

type UseArticleUpdateFormProps = {
  id: number
  defaultValues: ArticleUpdateRequest
}

export type ArticleFormValues = ArticleUpdateRequest

export const useArticleUpdateForm = ({
  id,
  defaultValues,
}: UseArticleUpdateFormProps) => {
  const navigate = useNavigate()

  const { alert, showError } = useAlert()

  const [content, setContent] = useState(() =>
    structuredClone(defaultValues.content),
  )

  const [tags, setTags] = useState(() => [
    ...defaultValues.tags,
  ])

  const mutation = useMutation({
    mutationFn: async (values: ArticleUpdateRequest) => {
      return updateArticle(id, values)
    },

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['articles'],
        }),

        queryClient.invalidateQueries({
          queryKey: ['article', id],
        }),

        queryClient.invalidateQueries({
          queryKey: ['articleTags'],
        }),
      ])

      await navigate({
        to: '/articles',
      })
    },

    onError: () => {
      showError(
        'Nie udało się zaktualizować artykułu. Spróbuj ponownie.',
      )
    },
  })

  const handleSubmit = () => {
    if (mutation.isPending) return

    const result = articleUpdateSchema.safeParse({
      ...defaultValues,
      content,
      tags,
    })

    if (!result.success) {
      showError(
        result.error.issues[0]?.message ??
          'Sprawdź dane artykułu.',
      )
      return
    }

    mutation.mutate(result.data)
  }

  return {
    content,
    setContent,
    tags,
    setTags,
    handleSubmit,
    mutation,
    alert,
  }
}