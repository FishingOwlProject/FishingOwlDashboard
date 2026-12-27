import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from '@tanstack/react-form'
import { useNavigate } from '@tanstack/react-router'

import { useAlert } from '../../../../../Components/Alerts/useAlert'

import { createArticle } from '../../../../../api/article/createArticle'
import { articleCreateSchema, type ArticleCreateFormValues } from '../../../../../api/article/ArticleSchemas'

const emptyDocument = {
  type: 'doc' as const,
  content: [],
}

const initialValues: ArticleCreateFormValues = {
  title: '',
  language: 'pl',
  content: emptyDocument,
  isPublished: false,
  tags: [],
}

export const useArticleCreateForm = () => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const { alert, showError } = useAlert()

  const mutation = useMutation({
    mutationFn: createArticle,

    onSuccess: async () => {
      await Promise.all([
          await queryClient.invalidateQueries({
            queryKey: ['articles'],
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
        'Nie udało się utworzyć artykułu. Spróbuj ponownie.',
      )
    },
  })

  const form = useForm({
    defaultValues: initialValues,

    validators: {
      onSubmit: articleCreateSchema,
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