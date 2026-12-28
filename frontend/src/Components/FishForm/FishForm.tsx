import { useState } from 'react'
 
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
 
import FormBase from '../Form/FormBase'
import FormRow from '../Form/FormRow'
import CustomAlert from '../Alerts/CustomAlert'
 
import { fields, labels, languages, type SavedVersions } from './fishFormTypes'
 
import { useFishForm } from './useFishForm'
 
import FishPreviewModal from '../../Pages/Fish/components/Preview/FishPreviewModal'
 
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
 
type FishFormProps = {
  initial?: SavedVersions
}
 
export function FishForm({
  initial = {},
}: FishFormProps) {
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
 
  return (
    <>
      <FormBase
        onSubmit={submit}
        useMultipartFormData
        loading={loading}
        buttonText={
          initial.pl || initial.en
            ? 'Zapisz zmiany'
            : 'Dodaj rybę'
        }
      >
        {errors.form && (
          <Alert severity="error">
            {errors.form}
          </Alert>
        )}
 
        {languages.map((lang) => (
          <section key={lang}>
            <h3>
              {lang === 'pl'
                ? 'Wersja polska'
                : 'Wersja angielska'}
            </h3>
 
            <Stack spacing={2}>
              {fields.map((field) => {
                const error = errors[lang + '.' + field]
 
                const suffix =
                  lang === 'pl'
                    ? 'po polsku'
                    : 'po angielsku'
 
                return (
                  <TextField
                    key={field}
                    fullWidth
                    label={labels[field] + ' ' + suffix}
                    disabled={loading}
                    multiline={field === 'description'}
                    minRows={
                      field === 'description'
                        ? 4
                        : undefined
                    }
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
            </Stack>
          </section>
        ))}
 
        <section>
          <h3>Wspólne dla obu wersji</h3>
 
          <Stack spacing={1} sx={{ mb: 2 }}>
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
 
            <FormControlLabel
              label="Gatunek inwazyjny"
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
                />
              }
            />
          </Stack>
 
          <FormRow>
            {(
              [
                'minProtectionLength',
                'maxProtectionLength',
              ] as const
            ).map((field) => (
              <TextField
                key={field}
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
                  setValues({
                    ...values,
                    [field]: event.target.value,
                  })
                }
              />
            ))}
          </FormRow>
 
          <Stack spacing={1} sx={{ mt: 3 }}>
            <label htmlFor="fish-image">
              Zdjęcie ryby
            </label>
 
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
                const input =
                  event.currentTarget as HTMLInputElement
 
                setValues((previous) => ({
                  ...previous,
                  image_file: input.files?.[0] ?? null,
                }))
              }}
            />
 
            <Typography variant="body2">
              {values.image && !values.image_file
                ? 'Zachowano aktualne zdjęcie'
                : ''}
            </Typography>
 
            {(errors.image || errors.image_file) && (
              <Alert severity="error">
                {errors.image || errors.image_file}
              </Alert>
            )}
          </Stack>
        </section>
 
        <Button
          type="button"
          variant="outlined"
          onClick={() => setOpen(true)}
        >
          Podgląd w aplikacji mobilnej
        </Button>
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