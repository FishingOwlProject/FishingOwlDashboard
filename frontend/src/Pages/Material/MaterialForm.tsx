import { useState, type FormEvent } from 'react'

import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
  Typography,
} from '@mui/material'

import { useQueryClient } from '@tanstack/react-query'

import { useSaveSuccess } from '../../Components/Alerts/SaveSuccessProvider'

import {
  materialFilesQueryKey,
  type MaterialVersions,
} from '../../api/material/materialFiles'

import {
  uploadMaterial,
  updateMaterial,
} from '../../api/material/uploadMaterial'

import FormBase from '../../Components/Form/FormBase'

import MaterialPreviewModal, {
  getMaterialType,
} from './MaterialPreviewModal'

import {
  formSectionSx,
  formSectionHeaderSx,
  formTitleSx,
  formDescriptionSx,
  formFieldsSx,
  formInputSx,
} from '../../formStyles'

const fileInputSx = {
  width: '100%',
  color: 'text.primary',
  fontSize: '0.875rem',

  '&::file-selector-button': {
    color: 'text.primary',
    backgroundColor: 'action.hover',
    border: '1px solid',
    borderColor: 'divider',
    borderRadius: 1.5,
    px: 1.5,
    py: 0.9,
    mr: 1.5,
    cursor: 'pointer',
  },
}

const levelCards = [
  {
    value: 'beginner',
    title: 'Początkujący',
    description: 'Podstawowa wiedza i proste zagadnienia.',
  },
  {
    value: 'advanced',
    title: 'Zaawansowany',
    description: 'Trudniejsze zagadnienia i bardziej szczegółowa wiedza.',
  },
] as const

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
  const [previewData, setPreviewData] = useState<FormData | null>(null)

  const [level, setLevel] = useState(
    initial?.pl.levels[0] ?? 'beginner',
  )

  const savedType = initial?.pl.type

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (pending) return

    const data = new FormData(event.currentTarget)
    const file = data.get('file')

    setError('')

    if (
      file instanceof File &&
      file.name &&
      !getMaterialType(file)
    ) {
      setError('Dozwolone są wyłącznie pliki PDF i MP4.')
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
    <FormBase
      onSubmit={handleSubmit}
      loading={pending}
      buttonText={editing ? 'Zapisz zmiany' : 'Dodaj materiał'}
      cancelTo={editing ? '/material' : undefined}
      useMultipartFormData
    >
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          pb: 2,
        }}
      >
  
        <Box>
          <Typography
            variant="h4"
            sx={formTitleSx}
          >
            {editing ? 'Edytuj materiał' : 'Nowy materiał'}
          </Typography>

          <Typography
            variant="body2"
            sx={formDescriptionSx}
          >
            Uzupełnij informacje o materiale, przygotuj opisy w obu
            językach i dodaj plik do aplikacji mobilnej.
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              md: 'minmax(0, 1.5fr) minmax(0, 0.9fr)',
            },
            gap: { xs: 2, lg: 3 },
            alignItems: 'start',
            width: '100%',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2.5,
              minWidth: 0,
            }}
          >
            <Box sx={formSectionSx}>
              <Box sx={formSectionHeaderSx}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 750 }}
                >
                  Wersja polska
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Podstawowe informacje o materiale w języku polskim.
                </Typography>
              </Box>

              <Box sx={formFieldsSx}>
                <TextField
                  fullWidth
                  name="title_pl"
                  label="Tytuł po polsku"
                  variant="outlined"
                  sx={formInputSx}
                  defaultValue={initial?.pl.title ?? ''}
                  disabled={pending}
                  slotProps={{
                    htmlInput: { maxLength: 255 },
                  }}
                  required
                />

                <TextField
                  fullWidth
                  name="description_pl"
                  label="Opis po polsku"
                  variant="outlined"
                  sx={formInputSx}
                  defaultValue={initial?.pl.description ?? ''}
                  disabled={pending}
                  multiline
                  minRows={6}
                  required
                />
              </Box>
            </Box>

            <Box sx={formSectionSx}>
              <Box sx={formSectionHeaderSx}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 750 }}
                >
                  Wersja angielska
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Przygotuj angielskie tłumaczenie materiału.
                </Typography>
              </Box>

              <Box sx={formFieldsSx}>
                <TextField
                  fullWidth
                  name="title_en"
                  label="Tytuł po angielsku"
                  variant="outlined"
                  sx={formInputSx}
                  defaultValue={initial?.en.title ?? ''}
                  disabled={pending}
                  slotProps={{
                    htmlInput: { maxLength: 255 },
                  }}
                  required
                />

                <TextField
                  fullWidth
                  name="description_en"
                  label="Opis po angielsku"
                  variant="outlined"
                  sx={formInputSx}
                  defaultValue={initial?.en.description ?? ''}
                  disabled={pending}
                  multiline
                  minRows={6}
                  required
                />
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2.5,
              minWidth: 0,
            }}
          >
            <Box sx={formSectionSx}>
              <Box sx={formSectionHeaderSx}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 750 }}
                >
                  Ustawienia materiału
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Określ poziom trudności materiału.
                </Typography>
              </Box>

              <Box>
                <Typography sx={{ fontWeight: 700, mb: 0.5 }}>
                  Poziom trudności
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1.5 }}
                >
                  Wybierz poziom odpowiedni dla materiału.
                </Typography>

                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                      xs: '1fr',
                      sm: 'repeat(2, minmax(0, 1fr))',
                    },
                    gap: 1.5,
                  }}
                >
                  {levelCards.map((item) => {
                    const selected = level === item.value

                    return (
                      <Box
                        key={item.value}
                        sx={{
                          border: '1px solid',
                          borderColor: selected
                            ? 'primary.main'
                            : 'divider',
                          borderRadius: 2,
                          bgcolor: selected
                            ? 'action.selected'
                            : 'background.default',
                          transition: 'border-color 0.2s ease',
                          minWidth: 0,
                        }}
                      >
                        <FormControlLabel
                          disabled={pending}
                          control={
                            <Checkbox
                              checked={selected}
                              onChange={() => setLevel(item.value)}
                              sx={{
                                ml: 0.5,
                                color: 'text.secondary',
                                '&.Mui-checked': {
                                  color: 'primary.main',
                                },
                              }}
                            />
                          }
                          label={
                            <Box sx={{ py: 1.5, pr: 1 }}>
                              <Typography sx={{ fontWeight: 700 }}>
                                {item.title}
                              </Typography>

                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {item.description}
                              </Typography>
                            </Box>
                          }
                          sx={{
                            m: 0,
                            width: '100%',
                            alignItems: 'flex-start',
                            '& .MuiCheckbox-root': {
                              mt: 1.25,
                            },
                            '& .MuiFormControlLabel-label': {
                              flex: 1,
                            },
                          }}
                        />
                      </Box>
                    )
                  })}
                </Box>

                <input
                  type="hidden"
                  name="level"
                  value={level}
                />
              </Box>
            </Box>

            <Box sx={formSectionSx}>
              <Box sx={formSectionHeaderSx}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 750 }}
                >
                  Plik materiału
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Dodaj dokument PDF lub nagranie MP4.
                </Typography>
              </Box>

              <Box sx={formFieldsSx}>
                <Box>
                  <Typography
                    component="label"
                    htmlFor="material-file"
                    variant="body2"
                    sx={{
                      display: 'block',
                      mb: 1,
                      fontWeight: 600,
                    }}
                  >
                    {editing
                      ? 'Zmień plik PDF lub MP4 (opcjonalnie)'
                      : 'Wybierz plik PDF lub MP4'}
                  </Typography>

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
                </Box>

                {editing && (
                  <Alert
                    severity="info"
                    sx={{ borderRadius: 2 }}
                  >
                    Aktualny typ materiału:{' '}
                    {savedType === 'pdf' ? 'PDF' : 'MP4'}. Jeśli nie
                    wybierzesz nowego pliku, obecny zostanie zachowany.
                  </Alert>
                )}

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  PDF do 20 MB, MP4 do 1000 MB.
                </Typography>

                <Button
                  type="button"
                  variant="outlined"
                  size="large"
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
              </Box>
            </Box>
          </Box>
        </Box>

        {error && (
          <Alert
            severity="error"
            sx={{ borderRadius: 2 }}
          >
            {error}
          </Alert>
        )}
      </Box>

      {previewData && (
        <MaterialPreviewModal
          data={previewData}
          existingType={savedType}
          onClose={() => setPreviewData(null)}
        />
      )}
    </FormBase>
  )
}