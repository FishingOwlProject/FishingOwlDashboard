import { useState } from 'react'
import type { FormEvent } from 'react'

import {
  Box,
  Typography,
  TextField,
  MenuItem,
  FormControlLabel,
  Switch,
  Paper,
} from '@mui/material'

import FormBase from '../../../../../Components/Form/FormBase'
import TiptapContentEditor from '../../../../../Components/Form/FormFields/RichTextFormField'
import { useArticleCreateForm } from './useArticleCreateForm'
import CustomAlert from '../../../../../Components/Alerts/CustomAlert'
import type { ArticleLanguage } from '../../../../../api/article/ArticleApiTypes'
import type { ArticleCreateFormValues } from '../../../../../api/article/ArticleSchemas'
import type { TiptapDocument } from '../../../../../types/TipTap'
import ArticleTagsField from '../ArticleTagsField'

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

const emptyDocument: TiptapDocument = {
  type: 'doc',
  content: [],
}

export default function ArticleCreateForm() {
  const { mutation, alert, submitArticle } = useArticleCreateForm()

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

    void submitArticle(values)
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
              sx={{
                fontWeight: 800,
                letterSpacing: '-0.8px',
                mb: 0.75,
              }}
            >
              Nowy artykuł
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Uzupełnij informacje i treść artykułu.
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                md: 'minmax(0, 0.9fr) minmax(0, 1.5fr)',
              },
              gap: { xs: 2, lg: 3 },
              alignItems: 'start',
            }}
          >
            <Paper elevation={0} sx={sectionSx}>
              <Box sx={{ mb: 2.5 }}>
                <Typography variant="h6" sx={{ fontWeight: 750 }}>
                  Informacje o artykule
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  Ustaw podstawowe informacje i publikację.
                </Typography>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2.5,
                }}
              >
                <TextField
                  fullWidth
                  label="Tytuł artykułu"
                  value={title}
                  disabled={mutation.isPending}
                  onChange={(event) => setTitle(event.target.value)}
                  sx={inputSx}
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
                  sx={inputSx}
                >
                  <MenuItem value="pl">Polski</MenuItem>
                  <MenuItem value="en">Angielski</MenuItem>
                </TextField>

                <Box>
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 700, mb: 1.25 }}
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
                    bgcolor: 'background.default',
                    border: '1px solid',
                    borderColor: 'divider',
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
                        <Typography variant="body2" sx={{ fontWeight: 650 }}>
                          Opublikuj artykuł
                        </Typography>

                        <Typography variant="caption" color="text.secondary">
                          Artykuł będzie dostępny dla użytkowników.
                        </Typography>
                      </Box>
                    }
                  />
                </Box>
              </Box>
            </Paper>

            <Paper elevation={0} sx={sectionSx}>
              <Box sx={{ mb: 2.5 }}>
                <Typography variant="h6" sx={{ fontWeight: 750 }}>
                  Treść artykułu
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  Przygotuj treść, którą zobaczą czytelnicy.
                </Typography>
              </Box>

              <TiptapContentEditor
                value={content}
                onChange={setContent}
              />
            </Paper>
          </Box>
        </Box>
      </FormBase>

      <CustomAlert {...alert} />
    </>
  )
}