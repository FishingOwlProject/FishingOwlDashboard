import {
  Autocomplete,
  CircularProgress,
  TextField,
} from '@mui/material'

import { useQuery } from '@tanstack/react-query'

import type { ArticleLanguage } from '../../../../api/article/ArticleApiTypes'
import { fetchArticleTags } from '../../../../api/article/fetchArticleTags'

type ArticleTagsFieldProps = {
  value: string[]
  language: ArticleLanguage
  onChange: (value: string[]) => void
}

export default function ArticleTagsField({
  value,
  language,
  onChange,
}: ArticleTagsFieldProps) {
  const {
    data: availableTags = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['articleTags', language],
    queryFn: () => fetchArticleTags(language),
    staleTime: 5 * 60 * 1000,
  })

  const tagOptions = availableTags.map((tag) => tag.name)

  const handleChange = (newValue: string[]) => {
    const uniqueTags = new Map<string, string>()

    newValue.forEach((tag) => {
      const cleanedTag = tag.trim()

      if (!cleanedTag) return

      const normalized = cleanedTag.toLowerCase()

      if (!uniqueTags.has(normalized)) {
        uniqueTags.set(normalized, cleanedTag)
      }
    })

    onChange(Array.from(uniqueTags.values()))
  }

  return (
    <Autocomplete<string, true, false, true>
      
      multiple
      freeSolo
      options={tagOptions}
      value={value}
      loading={isLoading}
      filterSelectedOptions
      onChange={(_, newValue) => {
        handleChange(newValue)
      }}
      renderInput={(params) => (
        <TextField
          {...params}

          label="Tagi artykułu"
          placeholder="Wybierz lub wpisz tag..."
          helperText={
            isError
              ? 'Nie udało się pobrać tagów.'
              : `Dostępne tagi: ${
                  language === 'pl' ? 'polskie' : 'angielskie'
                }. Możesz również dodać nowy tag.`
          }

          error={isError}
          
          slotProps={{
            ...params.slotProps,
            input: {
              ...params.slotProps.input,
              endAdornment: (
                <>
                  {isLoading && (
                    <CircularProgress
                      color="inherit"
                      size={20}
                    />
                  )}

                  {params.slotProps.input?.endAdornment}
                </>
              ),
            },
          }}
        />
      )}
    />
  )
}