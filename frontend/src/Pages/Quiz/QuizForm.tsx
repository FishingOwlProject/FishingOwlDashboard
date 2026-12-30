
import { Alert, Box, Typography } from '@mui/material'

import type { EducationQuizDetails } from '../../api/quiz/educationQuiz'
import FormBase from '../../Components/Form/FormBase'

import QuizBasicInfo from './components/QuizBasicInfo'
import QuizSettings from './components/QuizSettings'
import QuizQuestions from './components/QuizQuestions'
import { useQuizForm } from '../../hooks/useQuizForm'

type QuizFormProps = {
  initial?: EducationQuizDetails
}

export default function QuizForm({ initial }: QuizFormProps) {
  const {
    isEditing,
    pending,
    error,
    titlePl,
    setTitlePl,
    descriptionPl,
    setDescriptionPl,
    titleEn,
    setTitleEn,
    descriptionEn,
    setDescriptionEn,
    levels,
    toggleLevel,
    passingScore,
    setPassingScore,
    questions,
    updateQuestion,
    updateOption,
    setCorrectOption,
    addQuestion,
    removeQuestion,
    addOption,
    removeOption,
    handleSubmit,
  } = useQuizForm({ initial })

  const sectionSx = {
    p: { xs: 2, sm: 2.5, lg: 3 },
    border: '1px solid',
    borderColor: '#111827',
    borderRadius: 3,
    bgcolor: '#111827',
    boxShadow: '0 3px 12px rgba(0,0,0,0.15)',
    minWidth: 0,
  }

  return (
    <FormBase
      onSubmit={handleSubmit}
      loading={pending}
      buttonText={isEditing ? 'Zapisz zmiany' : 'Utwórz quiz'}
      cancelTo={isEditing ? '/quiz' : undefined}
      useMultipartFormData={false}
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
            {isEditing ? 'Edytuj quiz' : 'Nowy quiz'}
          </Typography>

          <Typography color="text.secondary" variant="body2">
            Przygotuj quiz edukacyjny, skonfiguruj jego poziom i dodaj pytania.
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
            <Box sx={sectionSx}>
              <Box sx={{ mb: 2.5 }}>
                <Typography variant="h6" sx={{ fontWeight: 750 }}>
                  Informacje podstawowe
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Podaj tytuł i opis quizu w obu językach.
                </Typography>
              </Box>

              <QuizBasicInfo
                titlePl={titlePl}
                setTitlePl={setTitlePl}
                descriptionPl={descriptionPl}
                setDescriptionPl={setDescriptionPl}
                titleEn={titleEn}
                setTitleEn={setTitleEn}
                descriptionEn={descriptionEn}
                setDescriptionEn={setDescriptionEn}
                disabled={pending}
              />
            </Box>

            <Box sx={sectionSx}>
              <Box sx={{ mb: 2.5 }}>
                <Typography variant="h6" sx={{ fontWeight: 750 }}>
                  Ustawienia quizu
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Wybierz poziom trudności i określ próg zaliczenia.
                </Typography>
              </Box>

              <QuizSettings
                levels={levels}
                toggleLevel={toggleLevel}
                passingScore={passingScore}
                setPassingScore={setPassingScore}
                disabled={pending}
              />
            </Box>
          </Box>

          <Box sx={sectionSx}>
            <Box sx={{ mb: 2.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 750 }}>
                Pytania i odpowiedzi
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Dodaj pytania i zaznacz jedną prawidłową odpowiedź dla każdego z nich.
              </Typography>
            </Box>

            <QuizQuestions
              questions={questions}
              disabled={pending}
              onQuestionChange={updateQuestion}
              onOptionChange={updateOption}
              onSetCorrectOption={setCorrectOption}
              onAddQuestion={addQuestion}
              onRemoveQuestion={removeQuestion}
              onAddOption={addOption}
              onRemoveOption={removeOption}
            />
          </Box>
        </Box>

        {error && (
          <Alert severity="error" sx={{ borderRadius: 2 }}>
            {error}
          </Alert>
        )}
      </Box>
    </FormBase>
  )
}
