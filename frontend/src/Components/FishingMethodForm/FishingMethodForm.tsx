import { useState, type FormEvent } from 'react'

import {
  Alert,
  Autocomplete,
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'

import {
  defaultFishingMethodFormValues,
  type FishingMethodFormProps,
  type FishingMethodFormValues,
} from './fishingMethodFormTypes'

import { useFishingMethodFormOptions } from './useFishingMethodFormOptions'

const languages = [
  {
    code: 'pl',
    heading: 'Wersja polska',
    titleLabel: 'Tytuł po polsku',
    contentLabel: 'Treść po polsku',
  },
  {
    code: 'en',
    heading: 'Wersja angielska',
    titleLabel: 'Tytuł po angielsku',
    contentLabel: 'Treść po angielsku',
  },
] as const

export default function FishingMethodForm({
  type,
  initialValues,
  isEdit = false,
  isPending,
  onSubmit,
  onCancel,
}: FishingMethodFormProps) {
  const [values, setValues] =
    useState<FishingMethodFormValues>(
      initialValues ?? defaultFishingMethodFormValues,
    )

  const [submitted, setSubmitted] = useState(false)

  const {
    methodsForTechniques,
    methodsForRigs,
    techniquesForRigs,
    isLoading,
    isError,
  } = useFishingMethodFormOptions()

  const hasTranslation = (language: 'pl' | 'en') => {
    return Boolean(
      values[language].title.trim() ||
      values[language].content.trim(),
    )
  }

  const hadTranslation = (language: 'pl' | 'en') => {
    return Boolean(
      initialValues?.[language].title.trim() ||
      initialValues?.[language].content.trim(),
    )
  }

  const requiresTranslation = (
    language: 'pl' | 'en',
  ) => {
    return (
      hasTranslation(language) ||
      (isEdit && hadTranslation(language))
    )
  }

  const noTranslationError =
    !hasTranslation('pl') && !hasTranslation('en')

  const translationError = languages.some(({ code }) => {
    return (
      requiresTranslation(code) &&
      (
        !values[code].title.trim() ||
        !values[code].content.trim()
      )
    )
  })

  const methodError =
    type === 'technique' &&
    values.fishingMethodId === null

  const requiresOptions = type !== 'method'

  const optionsUnavailable =
    requiresOptions && (isLoading || isError)

  const handleTranslationChange = (
    language: 'pl' | 'en',
    field: 'title' | 'content',
    value: string,
  ) => {
    setValues((previous) => ({
      ...previous,
      [language]: {
        ...previous[language],
        [field]: value,
      },
    }))
  }

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault()

    setSubmitted(true)

    if (
      noTranslationError ||
      translationError ||
      methodError ||
      isPending ||
      optionsUnavailable
    ) {
      return
    }

    onSubmit({
      ...values,
      pl: {
        title: values.pl.title.trim(),
        content: values.pl.content.trim(),
      },
      en: {
        title: values.en.title.trim(),
        content: values.en.content.trim(),
      },
    })
  }

  return (
    <Paper
      elevation={3}
      sx={{
        width: '100%',
        maxWidth: 900,
        p: {
          xs: 2,
          sm: 4,
        },
        borderRadius: 2,
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
      >
        <Stack spacing={3}>
          {requiresOptions && isError && (
            <Alert severity="error">
              Nie udało się pobrać dostępnych powiązań.
            </Alert>
          )}

          {type === 'technique' && (
            <Autocomplete
              fullWidth
              sx={{
                '& .MuiAutocomplete-clearIndicator': {
                  color: 'error.main',
                },
              }}
              options={methodsForTechniques}
              loading={isLoading}
              loadingText="Ładowanie..."
              disabled={isPending || optionsUnavailable}
              noOptionsText="Brak dostępnych metod połowu"
              getOptionLabel={(option) => option.title}
              isOptionEqualToValue={(option, value) =>
                option.id === value.id
              }
              value={
                methodsForTechniques.find(
                  (method) =>
                    method.id === values.fishingMethodId,
                ) ?? null
              }
              onChange={(_, selectedMethod) =>
                setValues((previous) => ({
                  ...previous,
                  fishingMethodId:
                    selectedMethod?.id ?? null,
                }))
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  required
                  label="Metoda połowu"
                  error={submitted && methodError}
                  helperText={
                    submitted && methodError
                      ? 'Wybierz metodę połowu.'
                      : 'Wybierz metodę nadrzędną dla podmetody.'
                  }
                />
              )}
            />
          )}

          {type === 'rig' && (
            <>
              <Autocomplete
                multiple
                fullWidth
                disableCloseOnSelect
                filterSelectedOptions
                sx={{
                  '& .MuiAutocomplete-clearIndicator': {
                    color: 'error.main',
                  },
                }}
                options={methodsForRigs}
                loading={isLoading}
                loadingText="Ładowanie..."
                disabled={isPending || optionsUnavailable}
                noOptionsText="Brak dostępnych metod połowu"
                getOptionLabel={(option) => option.title}
                isOptionEqualToValue={(option, value) =>
                  option.id === value.id
                }
                value={methodsForRigs.filter(
                  (method) =>
                    values.fishingMethodIds.includes(
                      method.id,
                    ),
                )}
                onChange={(_, selectedMethods) =>
                  setValues((previous) => ({
                    ...previous,
                    fishingMethodIds:
                      selectedMethods.map(
                        (method) => method.id,
                      ),
                  }))
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Metody połowu"
                    helperText="Możesz wybrać kilka metod połowu."
                  />
                )}
              />

              <Autocomplete
                multiple
                fullWidth
                disableCloseOnSelect
                filterSelectedOptions
                sx={{
                  '& .MuiAutocomplete-clearIndicator': {
                    color: 'error.main',
                  },
                }}
                options={techniquesForRigs}
                loading={isLoading}
                loadingText="Ładowanie..."
                disabled={isPending || optionsUnavailable}
                noOptionsText="Brak dostępnych podmetod połowu"
                getOptionLabel={(option) => option.title}
                isOptionEqualToValue={(option, value) =>
                  option.id === value.id
                }
                value={techniquesForRigs.filter(
                  (technique) =>
                    values.fishingTechniqueIds.includes(
                      technique.id,
                    ),
                )}
                onChange={(_, selectedTechniques) =>
                  setValues((previous) => ({
                    ...previous,
                    fishingTechniqueIds:
                      selectedTechniques.map(
                        (technique) => technique.id,
                      ),
                  }))
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Podmetody połowu"
                    helperText="Możesz wybrać kilka podmetod połowu."
                  />
                )}
              />
            </>
          )}

          {submitted && noTranslationError && (
            <Alert severity="error">
              Uzupełnij przynajmniej jedną wersję językową.
            </Alert>
          )}

          {languages.map(({
            code,
            heading,
            titleLabel,
            contentLabel,
          }) => {
            const required = requiresTranslation(code)

            const titleError =
              submitted &&
              required &&
              !values[code].title.trim()

            const contentError =
              submitted &&
              required &&
              !values[code].content.trim()

            return (
              <Stack key={code} spacing={3}>
                <Typography
                  component="h3"
                  variant="h6"
                  sx={{ fontWeight: 600 }}
                >
                  {heading}
                </Typography>

                <TextField
                  fullWidth
                  label={titleLabel}
                  value={values[code].title}
                  disabled={isPending}
                  error={titleError}
                  helperText={
                    titleError
                      ? 'Tytuł jest wymagany.'
                      : ''
                  }
                  onChange={(event) =>
                    handleTranslationChange(
                      code,
                      'title',
                      event.target.value,
                    )
                  }
                />

                <TextField
                  fullWidth
                  multiline
                  minRows={8}
                  label={contentLabel}
                  value={values[code].content}
                  disabled={isPending}
                  error={contentError}
                  helperText={
                    contentError
                      ? 'Treść jest wymagana.'
                      : ''
                  }
                  onChange={(event) =>
                    handleTranslationChange(
                      code,
                      'content',
                      event.target.value,
                    )
                  }
                />
              </Stack>
            )
          })}

          <Stack
            direction="row"
            spacing={2}
            sx={{
              justifyContent: 'center',
              pt: 2,
            }}
          >
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={isPending || optionsUnavailable}
            >
              {isPending ? 'Zapisywanie...' : 'Zapisz'}
            </Button>

            <Button
              type="button"
              variant="outlined"
              size="large"
              color="inherit"
              disabled={isPending}
              onClick={onCancel}
            >
              Anuluj
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Paper>
  )
}