
import { useState } from 'react'

import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  TextField,
  Typography,
} from '@mui/material'

import FormBase from '../Form/FormBase'
import CustomAlert from '../Alerts/CustomAlert'

import {
  fields,
  labels,
  languages,
  type SavedVersions,
} from './fishFormTypes'

import { useFishForm } from './useFishForm'

import FishPreviewModal from '../../Pages/Fish/components/Preview/FishPreviewModal'

const sectionSx = {
  p: { xs: 2, sm: 2.5, lg: 3 },
  border: '1px solid',
  borderColor: '#111827',
  borderRadius: 3,
  bgcolor: '#111827',
  boxShadow: '0 2px 12px rgba(197, 11, 11, 0.03)',
  minWidth: 0,
}

const inputSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: 2,
    bgcolor: 'background.paper',
  },
}

const fileInputSx = {
  width: '100%',
  color: 'text.secondary',
  fontSize: '0.875rem',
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

type FishFormProps = {
  initial?: SavedVersions
}

export function FishForm({ initial = {} }: FishFormProps) {
  const {
    values,
    setValues,
    alert,
    errors,
    submit,
    loading,
    fileKey,
  } = useFishForm(initial)

  const [open, setOpen] = useState(false)

  const isEditing = Boolean(initial.pl || initial.en)

  return (
    <>
      <FormBase
        onSubmit={submit}
        useMultipartFormData
        loading={loading}
        buttonText={isEditing ? 'Zapisz zmiany' : 'Dodaj rybę'}
        cancelTo={isEditing ? '/fish' : undefined}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
            width: '100%',
            pb: 2,
          }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                letterSpacing: '-0.8px',
                mb: 0.75,
              }}
            >
              {isEditing ? 'Edytuj rybę' : 'Nowa ryba'}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Uzupełnij informacje o gatunku w obu językach oraz dodaj zdjęcie.
            </Typography>
          </Box>

          {errors.form && (
            <Alert severity="error" sx={{ borderRadius: 2 }}>
              {errors.form}
            </Alert>
          )}

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                md: 'minmax(0, 0.9fr) minmax(0, 1.5fr)',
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
              {languages.map((lang) => (
                <Box key={lang} sx={sectionSx}>
                  <Box sx={{ mb: 2.5 }}>
                    <Typography variant="h6" sx={{ fontWeight: 750 }}>
                      {lang === 'pl' ? 'Wersja polska' : 'Wersja angielska'}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      {lang === 'pl'
                        ? 'Informacje o rybie w języku polskim.'
                        : 'Fish information in English.'}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {fields.map((field) => {
                      const error = errors[lang + '.' + field]
                      const suffix = lang === 'pl' ? 'po polsku' : 'po angielsku'

                      return (
                        <TextField
                          key={field}
                          fullWidth
                          label={`${labels[field]} ${suffix}`}
                          disabled={loading}
                          multiline={field === 'description'}
                          minRows={field === 'description' ? 4 : undefined}
                          error={!!error}
                          helperText={error}
                          value={values[lang][field]}
                          onChange={(event) => {
                            const text = event.target.value

                            setValues((previous) => ({
                              ...previous,
                              [lang]: {
                                ...previous[lang],
                                [field]: text,
                              },
                            }))
                          }}
                          sx={inputSx}
                        />
                      )
                    })}
                  </Box>
                </Box>
              ))}
            </Box>

            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2.5,
                minWidth: 0,
              }}
            >
              <Box sx={sectionSx}>
                <Box sx={{ mb: 2.5 }}>
                  <Typography variant="h6" sx={{ fontWeight: 750 }}>
                    Informacje wspólne
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    Dane dotyczące gatunku, niezależne od wersji językowej.
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                  <TextField
                    fullWidth
                    label="Nazwa łacińska"
                    value={values.latinName}
                    disabled={loading}
                    error={!!errors.latinName}
                    helperText={errors.latinName}
                    onChange={(event) => {
                      const latinName = event.target.value

                      setValues((previous) => ({
                        ...previous,
                        latinName,
                      }))
                    }}
                    sx={inputSx}
                  />

                  <Box
                    sx={{
                      p: 1.5,
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 2,
                      bgcolor: 'background.default',
                    }}
                  >
                    <FormControlLabel
                      label={
                        <Box>
                          <Typography sx={{ fontWeight: 650 }}>
                            Gatunek inwazyjny
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Zaznacz, jeśli ryba należy do gatunków inwazyjnych.
                          </Typography>
                        </Box>
                      }
                      disabled={loading}
                      control={
                        <Checkbox
                          checked={values.isInvasive}
                          onChange={(event) => {
                            const isInvasive = event.target.checked

                            setValues((previous) => ({
                              ...previous,
                              isInvasive,
                            }))
                          }}
                          sx={{
                            color: 'text.secondary',
                            '&.Mui-checked': {
                              color: 'primary.main',
                            },
                          }}
                        />
                      }
                      sx={{ m: 0, width: '100%' }}
                    />
                  </Box>

                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: {
                        xs: 'minmax(0, 1fr)',
                        sm: 'repeat(2, minmax(0, 1fr))',
                      },
                      gap: 2,
                    }}
                  >
                    {(
                      [
                        'minProtectionLength',
                        'maxProtectionLength',
                      ] as const
                    ).map((field) => (
                      <TextField
                        key={field}
                        fullWidth
                        label={
                          field === 'minProtectionLength'
                            ? 'Min. wymiar ochronny (cm)'
                            : 'Maks. wymiar ochronny (cm)'
                        }
                        type="number"
                        slotProps={{
                          htmlInput: {
                            min: 0,
                            step: 'any',
                          },
                        }}
                        value={values[field]}
                        disabled={loading}
                        error={!!errors[field]}
                        helperText={errors[field]}
                        onChange={(event) =>
                          setValues((previous) => ({
                            ...previous,
                            [field]: event.target.value,
                          }))
                        }
                        sx={inputSx}
                      />
                    ))}
                  </Box>
                </Box>
              </Box>

              <Box sx={sectionSx}>
                <Box sx={{ mb: 2.5 }}>
                  <Typography variant="h6" sx={{ fontWeight: 750 }}>
                    Zdjęcie ryby
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    Wybierz zdjęcie, które będzie prezentowane w aplikacji mobilnej.
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Box
                    component="input"
                    key={fileKey}
                    id="fish-image"
                    name="image_file"
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp"
                    disabled={loading}
                    sx={fileInputSx}
                    onChange={(event) => {
                      const input = event.currentTarget as HTMLInputElement

                      setValues((previous) => ({
                        ...previous,
                        image_file: input.files?.[0] ?? null,
                      }))
                    }}
                  />

                  {values.image && !values.image_file && (
                    <Typography variant="body2" color="success.main">
                      Zachowano aktualne zdjęcie
                    </Typography>
                  )}

                  {values.image_file && (
                    <Typography variant="body2" color="text.secondary">
                      Wybrany plik: {values.image_file.name}
                    </Typography>
                  )}

                  {(errors.image || errors.image_file) && (
                    <Alert severity="error" sx={{ borderRadius: 2 }}>
                      {errors.image || errors.image_file}
                    </Alert>
                  )}
                </Box>
              </Box>
            </Box>
          </Box>


          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              type="button"
              variant="outlined"
              disabled={loading}
              onClick={() => setOpen(true)}
              sx={{
                borderRadius: 2,
                px: 2.5,
                py: 1,
                fontWeight: 650,
              }}
            >
              Podgląd w aplikacji mobilnej
            </Button>
          </Box>
        </Box>
      </FormBase>

      <FishPreviewModal
        open={open}
        handleClose={() => setOpen(false)}
        values={values}
      />

      <CustomAlert {...alert} />
    </>
  )
}
