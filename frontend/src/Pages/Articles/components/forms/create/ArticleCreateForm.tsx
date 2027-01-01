import { useState } from 'react'
import type { FormEvent } from 'react'

import {
  Box,
  Typography,
  TextField,
  MenuItem,
  FormControlLabel,
  Switch,
} from '@mui/material'

import FormBase from '../../../../../Components/Form/FormBase'
import TiptapContentEditor from '../../../../../Components/Form/FormFields/RichTextFormField'
import type { ArticleApiResponse, ArticleCreateRequest, ArticleLanguage } from '../../../../../api/article/ArticleApiTypes'
import type { ArticleCreateFormValues } from '../../../../../api/article/ArticleSchemas'
import type { TiptapDocument } from '../../../../../types/TipTap'

import ArticleTagsField from '../ArticleTagsField'

import {
  formSectionSx,
  formSectionHeaderSx,
  formTitleSx,
  formDescriptionSx,
  formInputSx,
} from '../../../../../formStyles'
import type { UseMutationResult } from '@tanstack/react-query'

type ArticelCreateFormProps = {
  mutation: UseMutationResult<ArticleApiResponse, Error, ArticleCreateRequest, unknown>
  submitArticle: (values: {
    title: string;
    language: "pl" | "en";
    content: TiptapDocument;
    isPublished: boolean;
    tags: string[];
  }) => Promise<void>
}

const emptyDocument: TiptapDocument = {
  type: 'doc',
  content: [],
}

export default function ArticleCreateForm({
  mutation,
  submitArticle
}: ArticelCreateFormProps) {

  const [title, setTitle] = useState('')
  const [language, setLanguage] = useState<ArticleLanguage>('pl')
  const [tags, setTags] = useState<string[]>([])
  const [content, setContent] = useState<TiptapDocument>(emptyDocument)
  const [isPublished, setIsPublished] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const values: ArticleCreateFormValues = {
      title,
      language,
      tags,
      content,
      isPublished,
    }

    submitArticle(values)
  }

  return (
    <>
      <FormBase
        onSubmit={handleSubmit}
        useMultipartFormData={false}
        buttonText="Utwórz artykuł"
        loading={mutation.isPending}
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
              Nowy artykuł
            </Typography>

            <Typography
              variant="body2"
              sx={formDescriptionSx}
            >
              Uzupełnij informacje i treść artykułu.
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                md: 'minmax(0, 1.1fr) minmax(0, 1.5fr)',
              },
              gap: { xs: 2, lg: 3 },
              alignItems: 'start',
              width: '100%',
            }}
          >
            <Box sx={formSectionSx}>
              <Box sx={formSectionHeaderSx}>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 750, mb: 0.75 }}
                >
                  Informacje o artykule
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Ustaw podstawowe informacje i publikację.
                </Typography>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 3,
                }}
              >
                <TextField
                  fullWidth
                  label="Tytuł artykułu"
                  value={title}
                  disabled={mutation.isPending}
                  onChange={(event) => setTitle(event.target.value)}
                  sx={formInputSx}
                />

                <TextField
                  select
                  fullWidth
                  label="Język artykułu"
                  value={language}
                  disabled={mutation.isPending}
                  onChange={(event) => {
                    const value = event.target.value as ArticleLanguage

                    setLanguage(value)
                    setTags([])
                  }}
                  sx={formInputSx}
                >
                  <MenuItem value="pl">Polski</MenuItem>
                  <MenuItem value="en">Angielski</MenuItem>
                </TextField>

                <Box>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 750, mb: 1.75 }}
                  >
                    Tagi artykułu
                  </Typography>

                  <ArticleTagsField
                    language={language}
                    value={tags}
                    onChange={setTags}
                  />
                </Box>

                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    bgcolor: '#1F2937',
                    border: '1px solid',
                    borderColor: '#475569',
                  }}
                >
                  <FormControlLabel
                    sx={{ m: 0, width: '100%' }}
                    control={
                      <Switch
                        checked={isPublished}
                        disabled={mutation.isPending}
                        onChange={(event) =>
                          setIsPublished(event.target.checked)
                        }
                      />
                    }
                    label={
                      <Box>
                        <Typography
                          variant="body2"
                          sx={{ fontWeight: 650 }}
                        >
                          Opublikuj artykuł
                        </Typography>

                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          Artykuł będzie dostępny dla użytkowników.
                        </Typography>
                      </Box>
                    }
                  />
                </Box>
              </Box>
            </Box>

            <Box
              sx={{
                ...formSectionSx,
                display: 'flex',
                flexDirection: 'column',
                alignSelf: 'start',
              }}
            >
              <Box sx={formSectionHeaderSx}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 750 }}
                >
                  Treść artykułu
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Przygotuj treść, którą zobaczą czytelnicy.
                </Typography>
              </Box>

              <TiptapContentEditor
                value={content}
                onChange={setContent}
              />
            </Box>
          </Box>
        </Box>
      </FormBase>
    </>
  )
}