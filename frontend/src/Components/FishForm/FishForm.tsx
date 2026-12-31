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
import FormSection from '../Page/FormSection'
import LanguageChip from '../Page/LanguageChip'
import PageLayout from '../Page/PageLayout'
import { cardSx, secondaryButtonSx } from '../Page/formStyles'

const fileInputSx = {
  width: '100%',
  color: 'text.secondary',
  fontSize: '0.875rem',
  '&::file-selector-button': {
    color: 'primary.main',
    backgroundColor: 'transparent',
    border: '1px solid',
    borderColor: 'primary.main',
    borderRadius: 2,
    fontWeight: 600,
    px: 2,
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
        <PageLayout
          title={isEditing ? 'Edytuj rybę' : 'Nowa ryba'}
          description="Uzupełnij informacje o gatunku w obu językach oraz dodaj zdjęcie."
        >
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
                <FormSection
                  key={lang}
                  title={lang === 'pl' ? 'Wersja polska' : 'Wersja angielska'}
                  description={
                    lang === 'pl'
                      ? 'Informacje o rybie w języku polskim.'
                      : 'Fish information in English.'
                  }
                  aside={<LanguageChip language={lang} />}
                >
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
                        />
                      )
                    })}
                  </Box>
                </FormSection>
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
              <FormSection
                title="Informacje wspólne"
                description="Dane dotyczące gatunku, niezależne od wersji językowej."
              >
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
                  />

                  <Box
                    sx={{
                      ...cardSx,
                      p: 1.5,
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
                      />
                    ))}
                  </Box>
                </Box>
              </FormSection>

              <FormSection
                title="Zdjęcie ryby"
                description="Wybierz zdjęcie, które będzie prezentowane w aplikacji mobilnej."
              >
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
              </FormSection>
            </Box>
          </Box>


          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              type="button"
              variant="outlined"
              disabled={loading}
              onClick={() => setOpen(true)}
              sx={secondaryButtonSx}
            >
              Podgląd w aplikacji mobilnej
            </Button>
          </Box>
        </PageLayout>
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
