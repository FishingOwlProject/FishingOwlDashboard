import { useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useSaveSuccess } from '../../../../Components/Alerts/SaveSuccessProvider'
import { updateEcoTip } from '../../../../api/waterEtiquete/updateWaterEtiquete'
import { createEcoTipTranslation } from '../../../../api/waterEtiquete/createWaterEtiqueteTranslation'
import type { EcoTip } from '../../../../api/waterEtiquete/WaterEtiqueteSchema'

import { useAlert } from '../../../../Components/Alerts/useAlert'
import { useEcoTipForm } from '../../../../Components/WaterEtiqueteForm/WaterEtiqueteForm'

import {
  normalizeEcoTipTranslation,
  hasTranslationContent,
  validateEcoTipTranslation,
} from '../../../../Components/WaterEtiqueteForm/WaterEtiqueteUtils'

import type {
  EcoTipFormValues,
  EcoTipTranslationFormValues,
} from '../../../../Components/WaterEtiqueteForm/WaterEtiqueteFormTypes'

type EcoTipLanguage = 'pl' | 'en'

type EcoTipTranslations = {
  pl: EcoTip | null
  en: EcoTip | null
}

type OriginalTranslations = {
  pl: EcoTipTranslationFormValues | null
  en: EcoTipTranslationFormValues | null
}

const languages = ['pl', 'en'] as const

const toFormValues = (
  ecoTip: EcoTip | null,
): EcoTipTranslationFormValues => {
  return normalizeEcoTipTranslation({
    title: ecoTip?.title ?? '',
    description: ecoTip?.description ?? '',
  })
}

const getTranslationChanges = (
  values: EcoTipTranslationFormValues,
  original: EcoTipTranslationFormValues,
) => {
  const changes: Partial<EcoTipTranslationFormValues> = {}

  if (values.title !== original.title) {
    changes.title = values.title
  }

  if (values.description !== original.description) {
    changes.description = values.description
  }

  return changes
}

export const useUpdateEcoTipForm = (
  ecoTipId: number,
  data: EcoTipTranslations,
) => {
  const queryClient = useQueryClient()

  const { alert, showError } = useAlert()
  const { goToTable } = useSaveSuccess()

  const initialValues = useRef<EcoTipFormValues>({
    pl: toFormValues(data.pl),
    en: toFormValues(data.en),
  })

  const originalValues = useRef<OriginalTranslations>({
    pl: data.pl ? initialValues.current.pl : null,
    en: data.en ? initialValues.current.en : null,
  })

  const saveTranslation = async (
    language: EcoTipLanguage,
    values: EcoTipTranslationFormValues,
    creating: boolean,
  ) => {
    const original = originalValues.current[language]

    if (creating) {
      if (!hasTranslationContent(values)) {
        return false
      }

      await createEcoTipTranslation(ecoTipId, {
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

    await updateEcoTip(ecoTipId, {
      ...changes,
      language,
    })

    originalValues.current[language] = values

    return true
  }

  const mutation = useMutation({
    mutationFn: async (ecoTip: EcoTipFormValues) => {
      const values = {
        pl: normalizeEcoTipTranslation(ecoTip.pl),
        en: normalizeEcoTipTranslation(ecoTip.en),
      }

      for (const language of languages) {
        const translation = values[language]

        if (
          originalValues.current[language] ||
          hasTranslationContent(translation)
        ) {
          const validationError = validateEcoTipTranslation(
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
        '/ecoTip',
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
          queryKey: ['ecoTips'],
        }),
        queryClient.invalidateQueries({
          queryKey: ['ecoTip', ecoTipId],
        }),
      ])
    },
  })

  const form = useEcoTipForm({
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