import { useState, type FormEvent } from 'react'

import {
  Alert,
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material'

import { useQueryClient } from '@tanstack/react-query'
import { useSaveSuccess } from '../../Components/Alerts/SaveSuccessProvider'
import { materialFilesQueryKey, type MaterialVersions } from '../../Api/material/materialFiles'
import { uploadMaterial, updateMaterial } from '../../Api/material/uploadMaterial'

import FormBase from '../../Components/Form/FormBase'
import FormRow from '../../Components/Form/FormRow'

import MaterialPreviewModal, { getMaterialType } from './MaterialPreviewModal'

const fileInputSx = {
  '&::file-selector-button': {
    color: '#000',
    backgroundColor: '#e0e0e0',
    border: '1px solid #bdbdbd',
    borderRadius: 1,
    px: 1.5,
    py: 0.75,
    mr: 1.5,
    cursor: 'pointer',
  },
}

type MaterialFormProps = {
  initial?: MaterialVersions
}

export default function MaterialForm({
  initial,
}: MaterialFormProps) {
  const queryClient = useQueryClient()
  const { goToTable } = useSaveSuccess()

  const editing = Boolean(initial)

  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')

  const [previewData, setPreviewData] =
    useState<FormData | null>(null)

    const savedType = initial?.pl.type

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
 ) {
    if (pending) return

  const data = new FormData(event.currentTarget)

  const file = data.get('file')

  setError('')

  if (
    file instanceof File &&
    file.name &&
    !getMaterialType(file)
  ) {
    setError(
      'Dozwolone są wyłącznie pliki PDF i MP4.',
    )
    return
  }

  if (
    !editing &&
    (!(file instanceof File) || !file.name)
  ) {
    setError('Wybierz plik materiału.')
    return
  }

  setPending(true)

  try {
    const result = initial
      ? await updateMaterial(initial.pl.id, data)
      : await uploadMaterial(data)

    await queryClient.invalidateQueries({
      queryKey: materialFilesQueryKey,
    })

    if (initial) {
      await queryClient.invalidateQueries({
        queryKey: ['material-editor', initial.pl.id],
        refetchType: 'none',
      })
    }

    if (result.file_cleanup_failed) {
      await goToTable(
        '/material',
        'Materiał zapisano, ale nie udało się usunąć poprzedniego pliku z dysku.',
        'warning',
      )

      return
    }

    await goToTable(
      '/material',
      editing
        ? 'Materiał został zaktualizowany.'
        : 'Materiał został dodany.',
    )
  } catch (cause) {
    setError(
      cause instanceof Error
        ? cause.message
        : 'Nie udało się zapisać materiału.',
    )
  } finally {
    setPending(false)
  }
}

  return (
    <>
      {error && (
        <Alert severity="error">
          {error}
        </Alert>
      )}


      <FormBase
        onSubmit={handleSubmit}
        loading={pending}
        buttonText={
          editing
            ? 'Zapisz zmiany'
            : 'Dodaj materiał'
        }
        useMultipartFormData
      >
        <h3>Wersja polska</h3>

        <FormRow>
          <TextField
            name="title_pl"
            label="Tytuł po polsku"
            variant="filled"
            defaultValue={initial?.pl.title ?? ''}
            disabled={pending}
            slotProps={{
              htmlInput: { maxLength: 255 },
            }}
            required
          />
        </FormRow>

        <FormRow>
          <TextField
            name="description_pl"
            label="Opis po polsku"
            variant="filled"
            defaultValue={
              initial?.pl.description ?? ''
            }
            disabled={pending}
            multiline
            minRows={6}
            required
          />
        </FormRow>

        <h3>Wersja angielska</h3>

        <FormRow>
          <TextField
            name="title_en"
            label="Tytuł po angielsku"
            variant="filled"
            defaultValue={initial?.en.title ?? ''}
            disabled={pending}
            slotProps={{
              htmlInput: { maxLength: 255 },
            }}
            required
          />
        </FormRow>

        <FormRow>
          <TextField
            name="description_en"
            label="Opis po angielsku"
            variant="filled"
            defaultValue={
              initial?.en.description ?? ''
            }
            disabled={pending}
            multiline
            minRows={6}
            required
          />
        </FormRow>

        <FormRow>
          <TextField
            select
            name="level"
            label="Poziom"
            defaultValue={
              initial?.pl.levels[0] ?? 'beginner'
            }
            disabled={pending}
          >
            <MenuItem value="beginner">
              Początkujący
            </MenuItem>

            <MenuItem value="advanced">
              Zaawansowany
            </MenuItem>
          </TextField>
        </FormRow>

        <Stack spacing={1}>
          <label htmlFor="material-file">
            {editing
              ? 'Zmień plik PDF lub MP4 (opcjonalnie)'
              : 'Plik PDF lub MP4'}
          </label>

          <Box
            component="input"
            id="material-file"
            name="file"
            type="file"
            accept=".pdf,.mp4"
            required={!editing}
            disabled={pending}
            sx={fileInputSx}
          />

          {editing && (
            <Typography
              variant="body2"
              color="text.secondary"
            >
              Aktualny typ materiału:{' '}
              {savedType === 'pdf' ? 'PDF' : 'MP4'}.
              Jeśli nie wybierzesz nowego pliku,
              obecny zostanie zachowany.
            </Typography>
          )}

          <Typography
            variant="body2"
            color="text.secondary"
          >
            PDF do 20 MB, MP4 do 1000 MB.
          </Typography>
        </Stack>

        <Button
          type="button"
          variant="outlined"
          disabled={pending}
          onClick={(event) => {
            const form = event.currentTarget.form

            if (form) {
              setPreviewData(new FormData(form))
            }
          }}
        >
          Podgląd w aplikacji mobilnej
        </Button>
      </FormBase>

      {previewData && (
        <MaterialPreviewModal
          data={previewData}
          existingType={savedType}
          onClose={() => setPreviewData(null)}
        />
      )}

    </>
  )
}