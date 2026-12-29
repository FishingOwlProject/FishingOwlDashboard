import { useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useSaveSuccess } from '../../../../Components/Alerts/SaveSuccessProvider'
import { createWaterEtiquette } from '../../../../api/waterEtiquette/createWaterEtiquette'
import { createWaterEtiquetteTranslation } from '../../../../api/waterEtiquette/createWaterEtiquetteTranslation'
import { updateWaterEtiquette } from '../../../../api/waterEtiquette/updateWaterEtiquette'

import { useAlert } from '../../../../Components/Alerts/useAlert'
import { useWaterEtiquetteForm } from '../../../../Components/WaterEtiquetteForm/useWaterEtiquetteForm'

import {
  normalizeWaterEtiquetteTranslation,
  hasTranslationContent,
  validateWaterEtiquetteTipTranslation,
} from '../../../../Components/WaterEtiquetteForm/waterEtiquetteUtils'
import type { WaterEtiquetteFormValues, WaterEtiquetteTranslationFormValues } from '../../../../Components/WaterEtiquetteForm/waterEtiquetteFormTypes'

type WaterEtiquetteLanguage = 'pl' | 'en'

type SavedWaterEtiquetteTip = {
  id: number
  language: WaterEtiquetteLanguage
  values: WaterEtiquetteTranslationFormValues
}

export const useCreateWaterEtiquetteTipForm = () => {
  const queryClient = useQueryClient()

  const { alert, showError } = useAlert()
  const { goToTable } = useSaveSuccess()

  const savedWaterEtiquetteTip = useRef<SavedWaterEtiquetteTip | null>(null)

  const mutation = useMutation({
    mutationFn: async (waterEtiquette: WaterEtiquetteFormValues) => {
      const values = {
        pl: normalizeWaterEtiquetteTranslation(waterEtiquette.pl),
        en: normalizeWaterEtiquetteTranslation(waterEtiquette.en),
      }

      const languages = (['pl', 'en'] as const).filter(
        (language) => hasTranslationContent(values[language])
      )

      if (languages.length === 0) {
        throw new Error(
          'Uzupełnij przynajmniej jedną wersję językową.'
        )
      }

      for (const language of languages) {
        const validationError = validateWaterEtiquetteTipTranslation(
          values[language],
          language,
        )

        if (validationError) {
          throw new Error(validationError)
        }
      }

      if (!savedWaterEtiquetteTip.current) {
        const firstLanguage = languages[0]!

        const created = await createWaterEtiquette({
          ...values[firstLanguage],
          language: firstLanguage,
        })

        savedWaterEtiquetteTip.current = {
          id: created.id,
          language: firstLanguage,
          values: values[firstLanguage],
        }
      }

      const saved = savedWaterEtiquetteTip.current

      if (!languages.includes(saved.language)) {
        throw new Error(
          'Pierwsze tłumaczenie zostało już zapisane. Nie można go wyczyścić.'
        )
      }

      const currentValues = values[saved.language]

      if (
        saved.values.title !== currentValues.title ||
        saved.values.description !== currentValues.description
      ) {
        await updateWaterEtiquette(saved.id, {
          ...currentValues,
          language: saved.language,
        })

        saved.values = currentValues
      }

      for (const language of languages) {
        if (language === saved.language) {
          continue
        }

        await createWaterEtiquetteTranslation(saved.id, {
          ...values[language],
          language,
        })
      }
    },

    onSuccess: async () => {
      savedWaterEtiquetteTip.current = null

      await queryClient.invalidateQueries({
        queryKey: ['waterEtiquette'],
      })

      await goToTable(
        '/waterEtiquette',
        'Porada została dodana.',
      )
    },

    onError: async (error: Error) => {
      if (savedWaterEtiquetteTip.current) {
        await queryClient.invalidateQueries({
          queryKey: ['waterEtiquette'],
        })
      }

      if (
        error.message.startsWith('Uzupełnij') ||
        error.message.startsWith('Tytuł') ||
        error.message.startsWith('Opis') ||
        error.message.startsWith('Pierwsze')
      ) {
        showError(error.message)
        return
      }

      if (savedWaterEtiquetteTip.current) {
        showError(
          'Pierwsza wersja została zapisana, ale nie udało się zapisać wszystkich zmian. Spróbuj ponownie.'
        )
        return
      }

      showError('Nie udało się dodać porady.')
    },
  })

  const form = useWaterEtiquetteForm({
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