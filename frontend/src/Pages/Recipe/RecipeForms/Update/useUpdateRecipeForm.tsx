import { useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { fetchRecipeById } from '../../../../Api/recipe/fetchRecipeById'
import {
  updateRecipe,
  type RecipeUpdatePayload,
} from '../../../../Api/recipe/updateRecipe'
import { useRecipeForm } from '../../../../Components/RecipeForm/useRecipeForm'
import type { RecipeFormValues } from '../../../../Components/RecipeForm/recipeFormTypes'

export const useUpdateRecipeForm = (recipeId: number) => {
  const queryClient = useQueryClient()

  const [originalValues, setOriginalValues] =
    useState<RecipeFormValues | null>(null)

  const [isVisible, setIsVisible] = useState(false)
  const [message, setMessage] = useState('')
  const [severity, setSeverity] =
    useState<'success' | 'error'>('success')

  const {
    data,
    isLoading,
  } = useQuery({
    queryKey: ['recipe', recipeId],
    queryFn: () => fetchRecipeById(recipeId),
  })

  const mutation = useMutation({
    mutationFn: (payload: RecipeUpdatePayload) =>
      updateRecipe(recipeId, payload),

    onSuccess: async () => {
      setMessage('Zmiany zostały zapisane.')
      setSeverity('success')
      setIsVisible(true)

      await queryClient.invalidateQueries({
        queryKey: ['recipes'],
      })

      await queryClient.invalidateQueries({
        queryKey: ['recipe', recipeId],
      })
    },

    onError: () => {
      setMessage('Nie udało się zapisać zmian.')
      setSeverity('error')
      setIsVisible(true)
    },
  })

  const form = useRecipeForm({
    onSubmit: (values) => {
      if (!originalValues) {
        return
      }

      const payload: RecipeUpdatePayload = {}

      const plChanges: {
        name?: string
        content?: string
      } = {}

      const enChanges: {
        name?: string
        content?: string
      } = {}

      if (
        values.pl.name !== originalValues.pl.name &&
        values.pl.name.trim() !== ''
      ) {
        plChanges.name = values.pl.name
      }

      if (
        values.pl.content !== originalValues.pl.content &&
        values.pl.content.trim() !== ''
      ) {
        plChanges.content = values.pl.content
      }

      if (
        values.en.name !== originalValues.en.name &&
        values.en.name.trim() !== ''
      ) {
        enChanges.name = values.en.name
      }

      if (
        values.en.content !== originalValues.en.content &&
        values.en.content.trim() !== ''
      ) {
        enChanges.content = values.en.content
      }

      if (Object.keys(plChanges).length > 0) {
        payload.pl = plChanges
      }

      if (Object.keys(enChanges).length > 0) {
        payload.en = enChanges
      }

      if (Object.keys(payload).length === 0) {
        setMessage('Brak zmian do zapisania.')
        setSeverity('error')
        setIsVisible(true)
        return
      }

      mutation.mutate(payload)
    },
  }).form

  useEffect(() => {
    if (!data) {
      return
    }

    const values: RecipeFormValues = {
      pl: {
        name: data.pl?.name ?? '',
        content: data.pl?.content ?? '',
      },
      en: {
        name: data.en?.name ?? '',
        content: data.en?.content ?? '',
      },
    }

    setOriginalValues(values)

    form.setFieldValue('pl.name', values.pl.name)
    form.setFieldValue('pl.content', values.pl.content)
    form.setFieldValue('en.name', values.en.name)
    form.setFieldValue('en.content', values.en.content)
  }, [data])

  const alert = {
    isVisible,
    message,
    severity,
    onClose: () => setIsVisible(false),
  }

  return {
    form,
    mutation,
    alert,
    isLoading,
  }
}