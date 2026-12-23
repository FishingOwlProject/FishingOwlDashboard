import { useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useSaveSuccess } from '../../../../Components/Alerts/SaveSuccessProvider'
import { createEcoTip } from '../../../../Api/ecoTip/createEcoTip'
import { createEcoTipTranslation } from '../../../../Api/ecoTip/createEcoTipTranslation'
import { updateEcoTip } from '../../../../Api/ecoTip/updateEcoTip'

import { useAlert } from '../../../../Components/Alerts/useAlert'
import { useEcoTipForm } from '../../../../Components/EcoTipForm/useEcoTipForm'

import {
  normalizeEcoTipTranslation,
  hasTranslationContent,
  validateEcoTipTranslation,
} from '../../../../Components/EcoTipForm/ecoTipUtils'

import type {
  EcoTipFormValues,
  EcoTipTranslationFormValues,
} from '../../../../Components/EcoTipForm/ecoTipFormTypes'

type EcoTipLanguage = 'pl' | 'en'

type SavedEcoTip = {
  id: number
  language: EcoTipLanguage
  values: EcoTipTranslationFormValues
}

export const useCreateEcoTipForm = () => {
  const queryClient = useQueryClient()

  const { alert, showError } = useAlert()
  const { goToTable } = useSaveSuccess()

  const savedEcoTip = useRef<SavedEcoTip | null>(null)

  const mutation = useMutation({
    mutationFn: async (ecoTip: EcoTipFormValues) => {
      const values = {
        pl: normalizeEcoTipTranslation(ecoTip.pl),
        en: normalizeEcoTipTranslation(ecoTip.en),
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
        const validationError = validateEcoTipTranslation(
          values[language],
          language,
        )

        if (validationError) {
          throw new Error(validationError)
        }
      }

      if (!savedEcoTip.current) {
        const firstLanguage = languages[0]!

        const created = await createEcoTip({
          ...values[firstLanguage],
          language: firstLanguage,
        })

        savedEcoTip.current = {
          id: created.id,
          language: firstLanguage,
          values: values[firstLanguage],
        }
      }

      const saved = savedEcoTip.current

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
        await updateEcoTip(saved.id, {
          ...currentValues,
          language: saved.language,
        })

        saved.values = currentValues
      }

      for (const language of languages) {
        if (language === saved.language) {
          continue
        }

        await createEcoTipTranslation(saved.id, {
          ...values[language],
          language,
        })
      }
    },

    onSuccess: async () => {
      savedEcoTip.current = null

      await queryClient.invalidateQueries({
        queryKey: ['ecoTips'],
      })

      await goToTable(
        '/ecoTip',
        'Porada ekologiczna została dodana.',
      )
    },

    onError: async (error: Error) => {
      if (savedEcoTip.current) {
        await queryClient.invalidateQueries({
          queryKey: ['ecoTips'],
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

      if (savedEcoTip.current) {
        showError(
          'Pierwsza wersja została zapisana, ale nie udało się zapisać wszystkich zmian. Spróbuj ponownie.'
        )
        return
      }

      showError('Nie udało się dodać porady ekologicznej.')
    },
  })

  const form = useEcoTipForm({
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