import { useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useSaveSuccess } from '../../../../Components/Alerts/SaveSuccessProvider'
import type { WaterEtiquette } from '../../../../api/waterEtiquette/waterEtiquetteSchema'
import type { WaterEtiquetteFormValues, WaterEtiquetteTranslationFormValues } from '../../../../Components/WaterEtiquetteForm/waterEtiquetteFormTypes'
import { hasTranslationContent, normalizeWaterEtiquetteTranslation, validateWaterEtiquetteTipTranslation } from '../../../../Components/WaterEtiquetteForm/waterEtiquetteUtils'
import { useAlert } from '../../../../Components/Alerts/useAlert'
import { createWaterEtiquetteTranslation } from '../../../../api/waterEtiquette/createWaterEtiquetteTranslation'
import { updateWaterEtiquette } from '../../../../api/waterEtiquette/updateWaterEtiquette'
import { useWaterEtiquetteForm } from '../../../../Components/WaterEtiquetteForm/useWaterEtiquetteForm'

type WaterEtiquetteLanguage = 'pl' | 'en'

type WaterEtiquetteTranslations = {
  pl: WaterEtiquette | null
  en: WaterEtiquette | null
}

type OriginalTranslations = {
  pl: WaterEtiquetteTranslationFormValues | null
  en: WaterEtiquetteTranslationFormValues | null
}

const languages = ['pl', 'en'] as const

const toFormValues = (
  waterEtiquette: WaterEtiquette | null,
): WaterEtiquetteTranslationFormValues => {
  return normalizeWaterEtiquetteTranslation({
    title: waterEtiquette?.title ?? '',
    description: waterEtiquette?.description ?? '',
  })
}

const getTranslationChanges = (
  values: WaterEtiquetteTranslationFormValues,
  original: WaterEtiquetteTranslationFormValues,
) => {
  const changes: Partial<WaterEtiquetteTranslationFormValues> = {}

  if (values.title !== original.title) {
    changes.title = values.title
  }

  if (values.description !== original.description) {
    changes.description = values.description
  }

  return changes
}

export const useUpdateWaterEtiquetteForm = (
  waterEtiquette: number,
  data: WaterEtiquetteTranslations,
) => {
  const queryClient = useQueryClient()

  const { alert, showError } = useAlert()
  const { goToTable } = useSaveSuccess()

  const initialValues = useRef<WaterEtiquetteFormValues>({
    pl: toFormValues(data.pl),
    en: toFormValues(data.en),
  })

  const originalValues = useRef<OriginalTranslations>({
    pl: data.pl ? initialValues.current.pl : null,
    en: data.en ? initialValues.current.en : null,
  })

  const saveTranslation = async (
    language: WaterEtiquetteLanguage,
    values: WaterEtiquetteTranslationFormValues,
    creating: boolean,
  ) => {
    const original = originalValues.current[language]

    if (creating) {
      if (!hasTranslationContent(values)) {
        return false
      }

      await createWaterEtiquetteTranslation(waterEtiquette, {
        ...values,
        language,
      })

      originalValues.current[language] = values

      return true
    }

    if (!original) {
      return false
    }

    const changes = getTranslationChanges(values, original)

    if (Object.keys(changes).length === 0) {
      return false
    }

    await updateWaterEtiquette(waterEtiquette, {
      ...changes,
      language,
    })

    originalValues.current[language] = values

    return true
  }

  const mutation = useMutation({
    mutationFn: async (waterEtiquette: WaterEtiquetteFormValues) => {
      const values = {
        pl: normalizeWaterEtiquetteTranslation(waterEtiquette.pl),
        en: normalizeWaterEtiquetteTranslation(waterEtiquette.en),
      }

      for (const language of languages) {
        const translation = values[language]

        if (
          originalValues.current[language] ||
          hasTranslationContent(translation)
        ) {
          const validationError = validateWaterEtiquetteTipTranslation(
            translation,
            language,
          )

          if (validationError) {
            throw new Error(validationError)
          }
        }
      }

      const plChanged = await saveTranslation(
        'pl',
        values.pl,
        originalValues.current.pl === null,
      )

      const enChanged = await saveTranslation(
        'en',
        values.en,
        originalValues.current.en === null,
      )

      return plChanged || enChanged
    },

    onSuccess: async (hasChanges) => {
      if (!hasChanges) {
        showError('Nie wprowadzono żadnych zmian.')
        return
      }

      await goToTable(
        '/waterEtiquette',
        'Porada została zaktualizowana.',
      )
    },

    onError: (error: Error) => {
      if (
        error.message.startsWith('Tytuł') ||
        error.message.startsWith('Opis')
      ) {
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
          queryKey: ['waterEtiquette'],
        }),
        queryClient.invalidateQueries({
          queryKey: ['waterEtiquette', waterEtiquette],
        }),
      ])
    },
  })

  const form = useWaterEtiquetteForm({
    initialValues: initialValues.current,

    onSubmit: (values) => {
      if (!mutation.isPending) {
        mutation.mutate(values)
      }
    },
  }).form

  return {
    form,
    mutation,
    alert,
  }
}