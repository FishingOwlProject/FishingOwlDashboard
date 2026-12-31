import { useState, type FormEvent } from 'react'

import {
  Alert,
  Autocomplete,
  Box,
  Button,
  TextField,
  Typography,
} from '@mui/material'

import {
  defaultFishingMethodFormValues,
  type FishingMethodFormProps,
  type FishingMethodFormValues,
} from './fishingMethodFormTypes'

import { useFishingMethodFormOptions } from './useFishingMethodFormOptions'
import FishingMethodPreviewModal from './FishingMethodPreviewModal'

import FormSection from '../Page/FormSection'
import LanguageChip from '../Page/LanguageChip'
import PageLayout from '../Page/PageLayout'
import { secondaryButtonSx } from '../Page/formStyles'
import { primaryActionSx } from '../Page/styles'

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
  const [previewOpen, setPreviewOpen] = useState(false)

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

  const title = isEdit
    ? type === 'technique'
      ? 'Edytuj technikę'
      : 'Edytuj metodę połowu'
    : type === 'technique'
      ? 'Nowa technika'
      : 'Nowa metoda połowu'

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%', minWidth: 0 }}>
      <PageLayout title={title} description="Uzupełnij informacje dotyczące metody połowu.">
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

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            md:
              type === 'technique'
                ? 'minmax(280px, 0.9fr) minmax(0, 1.5fr)'
                : 'minmax(0, 1fr)',
          },
          gap: { xs: 2, lg: 3 },
          alignItems: 'start',
          width: '100%',
          minWidth: 0,
        }}
      >
        {type === 'technique' && (
          <FormSection
            title="Powiązanie techniki"
            description="Wybierz metodę połowu, do której należy ta technika."
          >
            <Autocomplete
              fullWidth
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
          </FormSection>
        )}

        <FormSection
          title="Informacje podstawowe"
          description="Podaj tytuł i treść metody połowu w obu językach."
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                md: 'repeat(2, minmax(0, 1fr))',
              },
              gap: { xs: 3, lg: 2.5 },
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
                <Box
                  key={code}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    minWidth: 0,
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        {heading}
                      </Typography>

                      <Typography variant="body2" color="text.secondary">
                        {description}
                      </Typography>
                    </Box>

                    <LanguageChip language={code} />
                  </Box>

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
                  />
                </Box>
              )
            })}
          </Box>
        </FormSection>
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          pt: 1,
        }}
      >
        <Button
          type="button"
          variant="outlined"
          size="large"
          onClick={() => setPreviewOpen(true)}
          disabled={isPending}
          sx={secondaryButtonSx}
        >
          Podgląd w aplikacji mobilnej
        </Button>
      </Box>

      {previewOpen && (
        <FishingMethodPreviewModal
          type={type}
          values={values}
          initialLanguage={
            !hasTranslation('pl') && hasTranslation('en')
              ? 'en'
              : 'pl'
          }
          onClose={() => setPreviewOpen(false)}
        />
      )}

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 2,
          pt: 1,
        }}
      >
        <Button
          type="button"
          variant="outlined"
          color="inherit"
          size="large"
          disabled={isPending}
          onClick={onCancel}
          sx={secondaryButtonSx}
        >
          Anuluj
        </Button>

        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={isPending || optionsUnavailable}
          sx={primaryActionSx}
        >
          {isPending ? 'Zapisywanie...' : 'Zapisz'}
        </Button>
      </Box>
      </PageLayout>
    </Box>
  )
}
