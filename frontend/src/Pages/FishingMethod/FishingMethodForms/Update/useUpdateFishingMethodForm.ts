import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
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
  method: 'Metoda połowu została zaktualizowana.',
  technique: 'Podmetoda połowu została zaktualizowana.',
  rig: 'Zestaw został zaktualizowany.',
}

const apiMap = {
  method: fishingMethodApi,
  technique: fishingTechniqueApi,
  rig: fishingRigApi,
}

const languages = ['pl', 'en'] as const

export const useUpdateFishingMethodForm = (
  type: FishingEntityType,
  id: number,
) => {
  const queryClient = useQueryClient()

  const { alert, showError } = useAlert()
  const { goToTable } = useSaveSuccess()

  const queryKey = ['fishingEntry', type, id] as const

  const api = apiMap[type]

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

  const query = useQuery({
    queryKey,

    queryFn: async (): Promise<FishingMethodFormValues> => {
      const [pl, en] = await Promise.all([
        api.fetchById(id, 'pl'),
        api.fetchById(id, 'en'),
      ])

      const existingEntry = pl ?? en

      if (!existingEntry) {
        throw new Error('Nie znaleziono wpisu.')
      }

      return {
        pl: {
          title: pl?.title ?? '',
          content: pl?.content ?? '',
        },
        en: {
          title: en?.title ?? '',
          content: en?.content ?? '',
        },

        fishingMethodId:
          'fishingMethodId' in existingEntry &&
          typeof existingEntry.fishingMethodId === 'number'
            ? existingEntry.fishingMethodId
            : null,

        fishingMethodIds:
          'fishingMethodIds' in existingEntry &&
          Array.isArray(existingEntry.fishingMethodIds)
            ? existingEntry.fishingMethodIds
            : [],

        fishingTechniqueIds:
          'fishingTechniqueIds' in existingEntry &&
          Array.isArray(existingEntry.fishingTechniqueIds)
            ? existingEntry.fishingTechniqueIds
            : [],
      }
    },

    gcTime: 0,
    refetchOnWindowFocus: false,
  })

  const mutation = useMutation({
    mutationFn: async (values: FishingMethodFormValues) => {
      const initialValues =
        queryClient.getQueryData<FishingMethodFormValues>(
          queryKey,
        )

      if (!initialValues) {
        throw new Error('Nie znaleziono danych wpisu.')
      }

      const filledLanguages = languages.filter(
        (language) =>
          values[language].title.trim() ||
          values[language].content.trim(),
      )

      if (filledLanguages.length === 0) {
        throw new Error(
          'Uzupełnij przynajmniej jedną wersję językową.',
        )
      }

      for (const language of filledLanguages) {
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

      const existingLanguages = languages.filter(
        (language) =>
          initialValues[language].title ||
          initialValues[language].content,
      )

      for (const language of existingLanguages) {
        if (!filledLanguages.includes(language)) {
          throw new Error(
            'Nie można wyczyścić istniejącego tłumaczenia.',
          )
        }
      }

      const updateTranslation = async (
        language: FishingLanguage,
        updateRelations: boolean,
      ) => {
        const basePayload = {
          title: values[language].title.trim(),
          content: values[language].content.trim(),
          language,
        }

        switch (type) {
          case 'method':
            await fishingMethodApi.update(
              id,
              basePayload,
            )
            break

          case 'technique':
            await fishingTechniqueApi.update(id, {
              ...basePayload,
              ...(updateRelations
                ? {
                    fishingMethodId:
                      values.fishingMethodId!,
                  }
                : {}),
            })
            break

          case 'rig':
            await fishingRigApi.update(id, {
              ...basePayload,
              ...(updateRelations
                ? {
                    fishingMethodIds:
                      values.fishingMethodIds,
                    fishingTechniqueIds:
                      values.fishingTechniqueIds,
                  }
                : {}),
            })
            break
        }
      }

      const sameIds = (
        first: number[],
        second: number[],
      ) =>
        first.length === second.length &&
        first.every((id) => second.includes(id))

      const relationsChanged =
        type === 'technique'
          ? values.fishingMethodId !==
            initialValues.fishingMethodId
          : type === 'rig'
            ? !sameIds(
                values.fishingMethodIds,
                initialValues.fishingMethodIds,
              ) ||
              !sameIds(
                values.fishingTechniqueIds,
                initialValues.fishingTechniqueIds,
              )
            : false

      let relationsSaved = !relationsChanged

      for (const language of existingLanguages) {
        const translationChanged =
          values[language].title.trim() !==
            initialValues[language].title ||
          values[language].content.trim() !==
            initialValues[language].content

        if (!translationChanged && relationsSaved) {
          continue
        }

        await updateTranslation(
          language,
          !relationsSaved,
        )

        relationsSaved = true

        queryClient.setQueryData<FishingMethodFormValues>(
          queryKey,
          (previous) =>
            previous
              ? {
                  ...previous,
                  [language]: values[language],
                  fishingMethodId: values.fishingMethodId,
                  fishingMethodIds: values.fishingMethodIds,
                  fishingTechniqueIds:
                    values.fishingTechniqueIds,
                }
              : previous,
        )
      }

      for (const language of filledLanguages) {
        if (existingLanguages.includes(language)) {
          continue
        }

        await api.createTranslation(id, {
          title: values[language].title.trim(),
          content: values[language].content.trim(),
          language,
        })

        queryClient.setQueryData<FishingMethodFormValues>(
          queryKey,
          (previous) =>
            previous
              ? {
                  ...previous,
                  [language]: values[language],
                }
              : previous,
        )
      }
    },

    onSuccess: async () => {
      await invalidateFishingQueries()

      await queryClient.invalidateQueries({
        queryKey,
      })

      await goToTable(
        '/fishingMethod',
        successMessages[type],
      )
    },

    onError: async (error: Error) => {
      await invalidateFishingQueries()

      if (
        error.message.startsWith('Uzupełnij') ||
        error.message.startsWith('Wybierz') ||
        error.message.startsWith('Nie można wyczyścić')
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

      showError(
        'Nie udało się zapisać wszystkich zmian. Sprawdź dane i spróbuj ponownie.',
      )
    },
  })

  return {
    query,
    mutation,
    alert,
  }
}