import { useMutation } from '@tanstack/react-query'
import { useForm } from '@tanstack/react-form'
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

  const mutation = useMutation({
    mutationFn: async (values: ArticleUpdateRequest) => {
      return updateArticle(id, values)
    },

    onSuccess: async () => {
      await Promise.all([
          await queryClient.invalidateQueries({
            queryKey: ['articles'],
          }),
          
          await queryClient.invalidateQueries({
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

  const form = useForm({
    defaultValues: {
      title: defaultValues.title,
      language: defaultValues.language,
      content: structuredClone(defaultValues.content),
      tags: [...defaultValues.tags],
    },

    validators: {
      onSubmit: articleUpdateSchema,
    },

    onSubmit: async ({ value }) => {
      await mutation.mutateAsync(value)
    },
  })

  return {
    form,
    mutation,
    alert,
  }
}