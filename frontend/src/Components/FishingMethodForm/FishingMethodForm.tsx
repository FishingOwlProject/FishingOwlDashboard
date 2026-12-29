
import { useState, type FormEvent } from 'react'

import {
  Alert,
  Autocomplete,
  Box,
  Button,
  Paper,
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
    description: 'Informacje w języku polskim.',
    titleLabel: 'Tytuł po polsku',
    contentLabel: 'Treść po polsku',
  },
  {
    code: 'en',
    heading: 'Wersja angielska',
    description: 'Information in English.',
    titleLabel: 'Tytuł po angielsku',
    contentLabel: 'Treść po angielsku',
  },
] as const

const sectionSx = {
  p: { xs: 2, sm: 2.5, lg: 3 },
  border: '1px solid',
  borderColor: 'divider',
  borderRadius: 3,
  bgcolor: 'background.paper',
  boxShadow: '0 2px 12px rgba(0,0,0,0.025)',
  minWidth: 0,
}

const inputSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: 2,
    bgcolor: 'background.default',
  },
}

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

  const requiresTranslation = (language: 'pl' | 'en') => {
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

  const requiresOptions = type === 'technique'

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
    <Box
      component="form"
      onSubmit={handleSubmit}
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
          sx={{
            fontWeight: 800,
            letterSpacing: '-0.8px',
            mb: 0.75,
          }}
        >
          {isEdit
            ? type === 'technique'
              ? 'Edytuj technikę'
              : 'Edytuj metodę połowu'
            : type === 'technique'
              ? 'Nowa technika'
              : 'Nowa metoda połowu'}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Uzupełnij informacje w obu językach.
        </Typography>
      </Box>

      {requiresOptions && isError && (
        <Alert severity="error" sx={{ borderRadius: 2 }}>
          Nie udało się pobrać dostępnych powiązań.
        </Alert>
      )}

      {submitted && noTranslationError && (
        <Alert severity="error" sx={{ borderRadius: 2 }}>
          Uzupełnij przynajmniej jedną wersję językową.
        </Alert>
      )}

      {type === 'technique' && (
        <Paper
          elevation={0}
          sx={sectionSx}
        >
          <Box sx={{ mb: 2.5 }}>
            <Typography variant="h6" sx={{ fontWeight: 750 }}>
              Powiązanie techniki
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Wybierz metodę połowu, do której należy ta technika.
            </Typography>
          </Box>

          <Autocomplete
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                bgcolor: 'background.default',
              },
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
                (method) => method.id === values.fishingMethodId,
              ) ?? null
            }
            onChange={(_, selectedMethod) =>
              setValues((previous) => ({
                ...previous,
                fishingMethodId: selectedMethod?.id ?? null,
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
        </Paper>
      )}

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            md: 'repeat(2, minmax(0, 1fr))',
          },
          gap: { xs: 2, lg: 3 },
          alignItems: 'start',
        }}
      >
        {languages.map(({
          code,
          heading,
          description,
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
            <Paper
              key={code}
              elevation={0}
              sx={sectionSx}
            >
              <Box sx={{ mb: 2.5 }}>
                <Typography variant="h6" sx={{ fontWeight: 750 }}>
                  {heading}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  {description}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                }}
              >
                <TextField
                  fullWidth
                  label={titleLabel}
                  value={values[code].title}
                  disabled={isPending}
                  error={!!titleError}
                  helperText={
                    titleError ? 'Tytuł jest wymagany.' : ''
                  }
                  onChange={(event) =>
                    handleTranslationChange(
                      code,
                      'title',
                      event.target.value,
                    )
                  }
                  sx={inputSx}
                />

                <TextField
                  fullWidth
                  multiline
                  minRows={8}
                  label={contentLabel}
                  value={values[code].content}
                  disabled={isPending}
                  error={!!contentError}
                  helperText={
                    contentError ? 'Treść jest wymagana.' : ''
                  }
                  onChange={(event) =>
                    handleTranslationChange(
                      code,
                      'content',
                      event.target.value,
                    )
                  }
                  sx={inputSx}
                />
              </Box>
            </Paper>
          )
        })}
      </Box>

      

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 2,
          pt: 2,
        }}
      >
        <Button
          type="button"
          variant="outlined"
          color="inherit"
          size="large"
          disabled={isPending}
          onClick={onCancel}
          sx={{
            borderRadius: 2,
            px: 3,
            fontWeight: 650,
          }}
        >
          Anuluj
        </Button>

        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={isPending || optionsUnavailable}
          sx={{
            borderRadius: 2,
            px: 3,
            fontWeight: 650,
          }}
        >
          {isPending ? 'Zapisywanie...' : 'Zapisz'}
        </Button>
      </Box>
    </Box>
  )
}
