import { useEffect, useRef } from 'react'
import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'

import { createRecipeTranslation } from '../../../../Api/recipe/createRecipeTranslation'
import { useSaveSuccess } from '../../../../Components/Alerts/SaveSuccessProvider'
import { useAlert } from '../../../../Components/Alerts/useAlert'
import { useRecipeForm } from '../../../../Components/RecipeForm/useRecipeForm'
import { normalizeRecipeTranslation } from '../../../../Components/RecipeForm/recipeUtils'

import {
  recipeSectionFields,
  type RecipeFormValues,
  type RecipeTranslationFormValues,
} from '../../../../Components/RecipeForm/recipeFormTypes'
import type { Recipe } from '../../../../Api/recipe/recipeSchema'
import { fetchRecipeById } from '../../../../Api/recipe/fetchRecipeById'
import { updateRecipe } from '../../../../Api/recipe/updateRecipe'

type RecipeLanguage = 'pl' | 'en'

type OriginalTranslations = {
  pl: RecipeTranslationFormValues | null
  en: RecipeTranslationFormValues | null
}

const languages = ['pl', 'en'] as const

const toFormValues = (
  recipe: Recipe | null,
): RecipeTranslationFormValues => {
  return normalizeRecipeTranslation({
    name: recipe?.name ?? '',
    fish: recipe?.fish ?? '',
    ingredients: recipe?.ingredients ?? '',
    preparation: recipe?.preparation ?? '',
    how_to_use: recipe?.how_to_use ?? '',
  })
}

const getTranslationChanges = (
  values: RecipeTranslationFormValues,
  original: RecipeTranslationFormValues,
) => {
  const changes: Partial<RecipeTranslationFormValues> = {}

  const fields = ['name', ...recipeSectionFields] as const

  for (const field of fields) {
    if (values[field] !== original[field]) {
      changes[field] = values[field]
    }
  }

  return changes
}

export const useUpdateRecipeForm = (recipeId: number) => {
  const queryClient = useQueryClient()
  const { alert, showError } = useAlert()
  const { goToTable } = useSaveSuccess()
  const originalValues = useRef<OriginalTranslations>({
    pl: null,
    en: null,
  })

  const initializedId = useRef<number | null>(null)

  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['recipe', recipeId],

    queryFn: async () => {
      const [pl, en] = await Promise.all([
        fetchRecipeById(recipeId, 'pl'),
        fetchRecipeById(recipeId, 'en'),
      ])

      if (!pl && !en) {
        throw new Error('Recipe not found')
      }

      return { pl, en }
    },

    refetchOnWindowFocus: false,
    gcTime: 0,
  })

  const saveTranslation = async (
    language: RecipeLanguage,
    values: RecipeTranslationFormValues,
  ) => {
    const original = originalValues.current[language]

    if (!original) {
      if (!Object.values(values).some((value) => value.trim())) {
        return false
      }

      await createRecipeTranslation(recipeId, {
        ...values,
        language,
      })

      originalValues.current[language] = values

      return true
    }

    const changes = getTranslationChanges(values, original)

    if (Object.keys(changes).length === 0) {
      return false
    }

    await updateRecipe(recipeId, {
      ...changes,
      language,
    })

    originalValues.current[language] = values

    return true
  }

  const mutation = useMutation({
    mutationFn: async (recipe: RecipeFormValues) => {
      const values = {
        pl: normalizeRecipeTranslation(recipe.pl),
        en: normalizeRecipeTranslation(recipe.en),
      }

      for (const language of languages) {
        const translation = values[language]

        const hasContent = Object.values(translation).some(
          (value) => value.trim()
        )

        if (
          (originalValues.current[language] || hasContent) &&
          (
            translation.name.length < 2 ||
            translation.name.length > 255
          )
        ) {
          throw new Error(
            `Nazwa przepisu (${language.toUpperCase()}) musi mieć od 2 do 255 znaków.`
          )
        }
      }

      const plChanged = await saveTranslation('pl', values.pl)
      const enChanged = await saveTranslation('en', values.en)

      return plChanged || enChanged
    },

    onSuccess: async (hasChanges) => {
      if (!hasChanges) {
        showError('Nie wprowadzono żadnych zmian.')
        return
      }

      await goToTable(
        '/recipe',
        'Przepis został zaktualizowany.',
      )
    },

    onError: (error: Error) => {
      if (error.message.startsWith('Nazwa przepisu')) {
        showError(error.message)
        return
      }

      showError(
        'Nie udało się zapisać wszystkich zmian. Spróbuj ponownie.'
      )
    },

    onSettled: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ['recipes'],
        }),
        queryClient.invalidateQueries({
          queryKey: ['recipe', recipeId],
        }),
      ])
    },
  })

  const form = useRecipeForm({
    onSubmit: (values) => {
      if (!mutation.isPending && initializedId.current === recipeId) {
        mutation.mutate(values)
      }
    },
  }).form

  useEffect(() => {
    if (!data || initializedId.current === recipeId) {
      return
    }

    const values: RecipeFormValues = {
      pl: toFormValues(data.pl),
      en: toFormValues(data.en),
    }

    originalValues.current = {
      pl: data.pl ? values.pl : null,
      en: data.en ? values.en : null,
    }

    form.setFieldValue('pl.name', values.pl.name)
    form.setFieldValue('en.name', values.en.name)

    for (const field of recipeSectionFields) {
      form.setFieldValue(`pl.${field}`, values.pl[field])
      form.setFieldValue(`en.${field}`, values.en[field])
}

initializedId.current = recipeId
  }, [data, form, recipeId])

  return {
    form,
    mutation,
    alert,
    isLoading,
    isError,
  }
}