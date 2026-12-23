import { useRef, useState } from 'react'
import { useSaveSuccess } from '../Alerts/SaveSuccessProvider'

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'

import { useAlert } from '../Alerts/useAlert'
import { saveVersions } from './fishFormApi'

import {
  initialValues,
  validate,
  type SavedVersions,
} from './fishFormTypes'

export function useFishForm(initial: SavedVersions) {
  const client = useQueryClient()

  const {
    alert,
    showError,
  } = useAlert()

  const { goToTable } = useSaveSuccess()

  const [values, setValues] = useState(
    () => initialValues(initial),
  )

  const [attempted, setAttempted] = useState(false)
  const [fileKey, setFileKey] = useState(0)

  const saved = useRef(initial)
  const uploaded = useRef<File | null>(null)

  const editing = Boolean(initial.pl || initial.en)

  async function refresh() {
    await Promise.all([
      client.invalidateQueries({
        queryKey: ['fish'],
      }),
      client.invalidateQueries({
        queryKey: ['recipe-fish-options'],
      }),
    ])
  }

  const mutation = useMutation({
    retry: false,

    mutationFn: async () => {
      let partial = false

      try {
        await saveVersions(
          values,
          saved.current,
          uploaded.current,
          (next, file) => {
            partial = true
            saved.current = next
            uploaded.current = file
          },
        )
      } catch (error) {
        if (partial) {
          throw new Error(
            'Zapisano część zmian. Sprawdź dane i ponów zapis w tym formularzu.',
          )
        }

        throw error
      }
    },

    onSuccess: async () => {
      if (!editing) {
        saved.current = {}
      }

      uploaded.current = null

      setAttempted(false)
      setValues(initialValues(saved.current))
      setFileKey((key) => key + 1)

      await refresh()

      await goToTable(
        '/fish',
        editing
        ? 'Ryba została zaktualizowana.'
        : 'Ryba została dodana.',
      )
    },

    onError: async (error) => {
      showError(error.message)
      await refresh()
    },
  })

  function submit() {
    if (mutation.isPending) {
      return
    }

    setAttempted(true)

    if (
      !Object.keys(
        validate(values, saved.current),
      ).length
    ) {
      mutation.mutate()
    }
  }

  return {
    values,
    setValues,
    alert,
    submit,
    fileKey,
    errors: attempted
      ? validate(values, saved.current)
      : {},
    loading: mutation.isPending,
  }
}