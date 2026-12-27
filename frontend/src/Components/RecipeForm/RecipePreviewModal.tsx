import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import { Box, Button, Checkbox, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { normalizeNewlines } from './recipeUtils'

import PreviewModal from '../PreviewModal/PreviewModal'
import { usePrevieTheme } from '../../hooks/usePreviewTheme'
import {
  usePreviewLanguage,
  type PreviewLanguage,
} from '../../hooks/usePreviewLanguage'
import type { PreviewAppColors } from '../../types/PreviewAppColors'
import {
  recipeSectionFields,
  type RecipeFormValues,
  type RecipeTranslationFormValues,
} from './recipeFormTypes'

type PreviewSection = {
  title: string
  lines: string[]
}

type RecipePreviewModalProps = {
  open: boolean
  handleClose: () => void
  values: RecipeFormValues
}

const headings = {
  pl: ['Polecana na', 'Składniki', 'Przygotowanie', 'Sposób użycia'],
  en: ['Recommended for', 'Ingredients', 'Preparation', 'How to use'],
}

function getPreviewSections(
  recipe: RecipeTranslationFormValues,
  language: PreviewLanguage,
): PreviewSection[] {
  return recipeSectionFields
    .map((field, index) => {
      const lines = normalizeNewlines(recipe[field])
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => line.replace(/^-+\s*/, ''))

      return {
        title: headings[language][index],
        lines,
      }
    })
    .filter((section) => section.lines.length > 0)
}

function RecipePreviewScreen({
  recipe,
  language,
  onBack,
  colors,
}: {
  recipe: RecipeTranslationFormValues
  language: PreviewLanguage
  onBack: () => void
  colors: PreviewAppColors
}) {
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const sections = getPreviewSections(recipe, language)

  return (
    <Box
      sx={{
        mt: 2,
        px: 2,
        pt: 3,
        pb: 3,
        borderRadius: 2,
        bgcolor: colors.background.app,
        color: colors.text.main,
      }}
    >
      <Button
        type="button"
        onClick={onBack}
        startIcon={<ChevronLeftIcon />}
        sx={{
          color: colors.primary,
          textTransform: 'none',
          px: 0,
        }}
      >
        {language === 'pl' ? 'Wróć' : 'Back'}
      </Button>

      <Typography
        sx={{
          my: 2,
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        {recipe.name || (language === 'pl' ? 'Nazwa przepisu' : 'Recipe name')}
      </Typography>

      {sections.length === 0 && (
        <Typography sx={{ color: colors.text.muted }}>
          {language === 'pl'
            ? 'Wpisz treść przepisu.'
            : 'Enter the recipe content.'}
        </Typography>
      )}

      {sections.map((section, sectionIndex) => {
        const title = section.title.toLowerCase()

        const isIngredients =
          title === 'składniki' || title === 'ingredients'

        const isPreparation =
          title === 'przygotowanie' || title === 'preparation'

        return (
          <Box
            key={`${section.title}-${sectionIndex}`}
            sx={{
              mb: '14px',
              p: 2,
              border: '1px solid',
              borderColor: colors.border.card,
              borderRadius: '16px',
              bgcolor: colors.background.card,
            }}
          >
            <Typography
              sx={{
                mb: '14px',
                color: colors.primary,
                fontSize: 18,
                fontWeight: 700,
                textTransform: 'capitalize',
              }}
            >
              {section.title}
            </Typography>

            {section.lines.map((line, lineIndex) => {
              const key = `${sectionIndex}-${lineIndex}`
              const isChecked = Boolean(checked[key])

              return (
                <Stack
                  key={key}
                  component={isIngredients ? 'label' : 'div'}
                  direction="row"
                  sx={{
                    alignItems: 'flex-start',
                    gap: '11px',
                    mb: '12px',
                  }}
                >
                  {isIngredients ? (
                    <Checkbox
                      checked={isChecked}
                      onChange={(_, nextChecked) => {
                        setChecked((previous) => ({
                          ...previous,
                          [key]: nextChecked,
                        }))
                      }}
                      sx={{
                        p: 0,
                        color: colors.border.subtle,
                        '&.Mui-checked': {
                          color: colors.primary,
                        },
                      }}
                    />
                  ) : isPreparation ? (
                    <Box
                      sx={{
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                        width: 27,
                        height: 27,
                        borderRadius: '50%',
                        bgcolor: colors.background.primarySoft,
                        color: colors.primary,
                        fontSize: 14,
                        fontWeight: 700,
                      }}
                    >
                      {lineIndex + 1}
                    </Box>
                  ) : (
                    <Box
                      sx={{
                        flexShrink: 0,
                        width: 7,
                        height: 7,
                        mt: '8px',
                        borderRadius: '50%',
                        bgcolor: colors.primary,
                      }}
                    />
                  )}

                  <Typography
                    sx={{
                      minWidth: 0,
                      flex: 1,
                      fontSize: 16,
                      lineHeight: '23px',
                      overflowWrap: 'anywhere',
                      color: isChecked
                        ? colors.text.muted
                        : colors.text.main,
                      textDecoration: isChecked
                        ? 'line-through'
                        : 'none',
                    }}
                  >
                    {line}
                  </Typography>
                </Stack>
              )
            })}
          </Box>
        )
      })}
    </Box>
  )
}

export default function RecipePreviewModal({
  open,
  handleClose,
  values,
}: RecipePreviewModalProps) {
  const { colors, themeMode, toggleTheme } = usePrevieTheme()
  const { previewLanguage, setPreviewLanguage } = usePreviewLanguage()

  const renderPreview = (language: PreviewLanguage) => (
    <RecipePreviewScreen
      key={language}
      recipe={values[language]}
      language={language}
      onBack={handleClose}
      colors={colors}
    />
  )

  return (
    <PreviewModal
      open={open}
      handleClose={handleClose}
      headerText="Podgląd przepisu"
      bodyText="Tak będzie wyglądać przepis w aplikacji mobilnej."
      previewLanguage={previewLanguage}
      previewTheme={themeMode}
      togglePreviewTheme={toggleTheme}
      setLanguage={setPreviewLanguage}
      PlChildren={renderPreview('pl')}
      EnChildren={renderPreview('en')}
    />
  )
}