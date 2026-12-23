import { useRef, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useSaveSuccess } from '../../../../Components/Alerts/SaveSuccessProvider'
import { fishingMethodApi } from '../../../../Api/fishingMethod/fishingMethodApi'
import { fishingTechniqueApi } from '../../../../Api/fishingTechnique/fishingTechniqueApi'
import { fishingRigApi } from '../../../../Api/fishingRig/fishingRigApi'

import { useAlert } from '../../../../Components/Alerts/useAlert'

import type {
  FishingMethodFormValues,
} from '../../../../Components/FishingMethodForm/fishingMethodFormTypes'

import type {
  FishingLanguage,
} from '../../../../Api/fishingApi'

import type {
  FishingEntityType,
} from '../../FishingTable/useFishingActions'

import {
  fishingMethodsQueryKey,
  fishingTechniquesQueryKey,
  fishingRigsQueryKey,
} from '../../FishingTable/useFetchFishingData'

const successMessages = {
  method: 'Metoda połowu została dodana.',
  technique: 'Podmetoda połowu została dodana.',
  rig: 'Zestaw został dodany.',
}

type SavedFishingEntry = {
  id: number
  language: FishingLanguage
}

export const useCreateFishingMethodForm = (
  type: FishingEntityType,
) => {
  const queryClient = useQueryClient()

  const { alert, showError } = useAlert()
  const { goToTable } = useSaveSuccess()

  const [formKey, setFormKey] = useState(0)

  const savedEntry = useRef<SavedFishingEntry | null>(null)

  const invalidateFishingQueries = async () => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: fishingMethodsQueryKey,
      }),
      queryClient.invalidateQueries({
        queryKey: fishingTechniquesQueryKey,
      }),
      queryClient.invalidateQueries({
        queryKey: fishingRigsQueryKey,
      }),
    ])
  }

  const mutation = useMutation({
    mutationFn: async (values: FishingMethodFormValues) => {
      const languages = (['pl', 'en'] as const).filter(
        (language) =>
          values[language].title.trim() ||
          values[language].content.trim(),
      )

      if (languages.length === 0) {
        throw new Error(
          'Uzupełnij przynajmniej jedną wersję językową.',
        )
      }

      for (const language of languages) {
        if (
          !values[language].title.trim() ||
          !values[language].content.trim()
        ) {
          throw new Error(
            `Uzupełnij wszystkie pola wersji ${language.toUpperCase()}.`,
          )
        }
      }

      if (
        type === 'technique' &&
        values.fishingMethodId === null
      ) {
        throw new Error('Wybierz metodę połowu.')
      }

      const firstLanguage = languages[0]!

      if (!savedEntry.current) {
        const basePayload = {
          title: values[firstLanguage].title.trim(),
          content: values[firstLanguage].content.trim(),
          language: firstLanguage,
        }

        let createdId: number

        switch (type) {
          case 'method': {
            const created = await fishingMethodApi.create(
              basePayload,
            )

            createdId = created.id
            break
          }

          case 'technique': {
            const created = await fishingTechniqueApi.create({
              ...basePayload,
              fishingMethodId: values.fishingMethodId!,
            })

            createdId = created.id
            break
          }

          case 'rig': {
            const created = await fishingRigApi.create({
              ...basePayload,
              fishingMethodIds: values.fishingMethodIds,
              fishingTechniqueIds: values.fishingTechniqueIds,
            })

            createdId = created.id
            break
          }
        }

        savedEntry.current = {
          id: createdId,
          language: firstLanguage,
        }
      } else {
        const saved = savedEntry.current

        if (!languages.includes(saved.language)) {
          throw new Error(
            'Pierwsze tłumaczenie zostało już zapisane. Nie można go wyczyścić.',
          )
        }

        const updatePayload = {
          title: values[saved.language].title.trim(),
          content: values[saved.language].content.trim(),
          language: saved.language,
        }

        switch (type) {
          case 'method':
            await fishingMethodApi.update(
              saved.id,
              updatePayload,
            )
            break

          case 'technique':
            await fishingTechniqueApi.update(saved.id, {
              ...updatePayload,
              fishingMethodId: values.fishingMethodId!,
            })
            break

          case 'rig':
            await fishingRigApi.update(saved.id, {
              ...updatePayload,
              fishingMethodIds: values.fishingMethodIds,
              fishingTechniqueIds: values.fishingTechniqueIds,
            })
            break
        }
      }

      const saved = savedEntry.current

      for (const language of languages) {
        if (language === saved.language) {
          continue
        }

        const translationPayload = {
          title: values[language].title.trim(),
          content: values[language].content.trim(),
          language,
        }

        switch (type) {
          case 'method':
            await fishingMethodApi.createTranslation(
              saved.id,
              translationPayload,
            )
            break

          case 'technique':
            await fishingTechniqueApi.createTranslation(
              saved.id,
              translationPayload,
            )
            break

          case 'rig':
            await fishingRigApi.createTranslation(
              saved.id,
              translationPayload,
            )
            break
        }
      }
    },

    onSuccess: async () => {
      savedEntry.current = null

      await invalidateFishingQueries()

      setFormKey((previous) => previous + 1)

      await goToTable(
        '/fishingMethod',
        successMessages[type],
      )

    },

    onError: async (error: Error) => {
      if (savedEntry.current) {
        await invalidateFishingQueries()
      }

      if (
        error.message.startsWith('Uzupełnij') ||
        error.message.startsWith('Wybierz') ||
        error.message.startsWith('Pierwsze tłumaczenie')
      ) {
        showError(error.message)
        return
      }

      if (
        error.message.includes(
          'Cannot assign a fishing technique',
        )
      ) {
        showError(
          'Wybrana metoda posiada już przypisane zestawy.',
        )
        return
      }

      if (
        error.message.includes(
          'Cannot assign a rig directly',
        )
      ) {
        showError(
          'Nie można przypisać zestawu do metody posiadającej podmetody.',
        )
        return
      }

      if (
        error.message.includes('translation already exists')
      ) {
        showError(
          'Tłumaczenie w tym języku już istnieje.',
        )
        return
      }

      if (savedEntry.current) {
        showError(
          'Pierwsza wersja językowa została zapisana, ale nie udało się zapisać wszystkich zmian. Spróbuj ponownie.',
        )
        return
      }

      showError('Nie udało się dodać wpisu.')
    },
  })

  return {
    mutation,
    alert,
    formKey,
  }
}