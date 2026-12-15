import { useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  fetchRecipeById,
  type RecipeTranslation,
} from '../../../../Api/recipe/fetchRecipeById'
import {
  updateRecipe,
  type RecipeTranslationUpdate,
  type RecipeUpdatePayload,
} from '../../../../Api/recipe/updateRecipe'
import { useRecipeForm } from '../../../../Components/RecipeForm/useRecipeForm'
import {
  recipeSectionFields,
  type RecipeFormValues,
  type RecipeTranslationFormValues,
} from '../../../../Components/RecipeForm/recipeFormTypes'


function toFormValues(
  translation: RecipeTranslation,
): RecipeTranslationFormValues {
  const hasSections = recipeSectionFields.some(
  (field) => translation[field] != null,
  )
  return {
    name: translation.name ?? '',
    content: translation.content ?? '',
    fish: translation.fish ?? '',
    ingredients: translation.ingredients ?? '',
    preparation: translation.preparation ?? (hasSections ? '' : translation.content ?? ''),
    how_to_use: translation.how_to_use ?? '',
  }
}

function getTranslationChanges(
  values: RecipeTranslationFormValues,
  original: RecipeTranslationFormValues,
): RecipeTranslationUpdate {
  const changes: RecipeTranslationUpdate = {}

  if (values.name !== original.name && values.name.trim() !== '') {
    changes.name = values.name
  }

  if (values.content !== original.content && values.content.trim() !== '') {
    changes.content = values.content
  }

  const sectionsChanged = recipeSectionFields.some(
    (field) => values[field] !== original[field],
  )

  if (sectionsChanged) {
    for (const field of recipeSectionFields) {
      changes[field] = values[field]
    }
  }

  return changes
}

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

      const plChanges = getTranslationChanges(values.pl, originalValues.pl)
      const enChanges = getTranslationChanges(values.en, originalValues.en)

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
      pl: toFormValues(data.pl),
      en: toFormValues(data.en),
    }

    setOriginalValues(values)
    form.setFieldValue('pl.name', values.pl.name)
    form.setFieldValue('pl.content', values.pl.content)
    form.setFieldValue('en.name', values.en.name)
    form.setFieldValue('en.content', values.en.content)

    for (const field of recipeSectionFields) {
      form.setFieldValue(`pl.${field}`, values.pl[field])
      form.setFieldValue(`en.${field}`, values.en[field])
    }
  }, [data, form])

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