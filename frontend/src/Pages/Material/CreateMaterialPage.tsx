import { useRef, useState, type FormEvent } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { Alert, Box, Button, MenuItem, Stack, TextField, Typography } from '@mui/material'

import { materialFilesQueryKey } from '../../Api/material/materialFiles'
import { uploadMaterial } from '../../Api/material/uploadMaterial'
import FormBase from '../../Components/Form/FormBase'
import FormRow from '../../Components/Form/FormRow'
import { ButtonLink } from '../../Components/Links/ButtonLink'
import MainContainer from '../../Components/MainContainer/MainContainer'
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

export default function CreateMaterialPage() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const thumbnailInputRef = useRef<HTMLInputElement>(null)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [materialType, setMaterialType] =
    useState<ReturnType<typeof getMaterialType>>(null)
  const [hasThumbnail, setHasThumbnail] = useState(false)
  const [previewData, setPreviewData] = useState<FormData | null>(null)

  function clearThumbnail() {
    if (thumbnailInputRef.current) {
      thumbnailInputRef.current.value = ''
    }

    setHasThumbnail(false)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (pending) return

    const data = new FormData(event.currentTarget)
    const thumbnail = data.get('thumbnail')

    if (thumbnail instanceof File && thumbnail.name === '') {
      data.delete('thumbnail')
    }

    setPending(true)
    setError('')

    try {
      await uploadMaterial(data)
      await queryClient.invalidateQueries({ queryKey: materialFilesQueryKey })

      await navigate({
        to: '/material',
        search: { added: true },
        replace: true,
      })
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : 'Nie udało się dodać materiału.',
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <MainContainer>
      <Typography variant="h1" sx={{ fontWeight: 400 }}>
        Dodaj materiał
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <FormBase
        onSubmit={handleSubmit}
        loading={pending}
        buttonText="Dodaj materiał"
        useMultipartFormData={false}
      >
        <h3>Wersja polska</h3>

        <FormRow>
          <TextField
            name="title_pl"
            label="Tytuł po polsku"
            variant="filled"
            required
          />
        </FormRow>

        <FormRow>
          <TextField
            name="description_pl"
            label="Opis po polsku"
            variant="filled"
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
            required
          />
        </FormRow>

        <FormRow>
          <TextField
            name="description_en"
            label="Opis po angielsku"
            variant="filled"
            multiline
            minRows={6}
            required
          />
        </FormRow>

        <FormRow>
          <TextField select name="level" label="Poziom" defaultValue="beginner">
            <MenuItem value="beginner">Początkujący</MenuItem>
            <MenuItem value="advanced">Zaawansowany</MenuItem>
          </TextField>
        </FormRow>

        <Stack spacing={1}>
          <label htmlFor="material-file">Plik PDF, MP4 lub zdjęcie</label>

          <Box
            component="input"
            id="material-file"
            name="file"
            type="file"
            accept=".pdf,.mp4,.jpg,.jpeg,.png,.webp"
            required
            sx={fileInputSx}
            onChange={(event) => {
              const input = event.currentTarget as HTMLInputElement
              const nextType = getMaterialType(input.files?.[0] ?? null)

              setMaterialType(nextType)

              if (nextType !== 'pdf' && nextType !== 'video') {
                clearThumbnail()
              }
            }}
          />
        </Stack>

        {(materialType === 'pdf' || materialType === 'video') && (
          <Stack spacing={1}>
            <label htmlFor="material-thumbnail">Miniatura (opcjonalna)</label>

            <Box
              component="input"
              ref={thumbnailInputRef}
              id="material-thumbnail"
              name="thumbnail"
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              sx={fileInputSx}
              onChange={(event) => {
                const input = event.currentTarget as HTMLInputElement
                setHasThumbnail(Boolean(input.files?.length))
              }}
            />

            {hasThumbnail && (
              <Button
                type="button"
                color="error"
                variant="outlined"
                sx={{ alignSelf: 'flex-start' }}
                onClick={clearThumbnail}
              >
                Usuń miniaturę
              </Button>
            )}
          </Stack>
        )}

        <Button
          type="button"
          variant="outlined"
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
          onClose={() => setPreviewData(null)}
        />
      )}

      <ButtonLink to="/material" variant="outlined">
        Wróć do materiałów
      </ButtonLink>
    </MainContainer>
  )
}