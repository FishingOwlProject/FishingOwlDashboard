import { Alert, Box } from '@mui/material'

import type { EducationQuizDetails } from '../../../api/quiz/educationQuiz'
import FormBase from '../../../Components/Form/FormBase'

import QuizBasicInfo from './QuizBasicInfo'
import QuizSettings from './QuizSettings'
import QuizQuestions from './QuizQuestions'
import { useQuizForm } from '../../../hooks/useQuizForm'
import FormSection from '../../../Components/Page/FormSection'
import PageLayout from '../../../Components/Page/PageLayout'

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

  return (
    <FormBase
      onSubmit={handleSubmit}
      loading={pending}
      buttonText={isEditing ? 'Zapisz zmiany' : 'Utwórz quiz'}
      cancelTo={isEditing ? '/quiz' : undefined}
      useMultipartFormData={false}
    >
      <PageLayout
        title={isEditing ? 'Edytuj quiz' : 'Nowy quiz'}
        description="Przygotuj quiz edukacyjny, skonfiguruj jego poziom i dodaj pytania."
      >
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
            <FormSection
              title="Informacje podstawowe"
              description="Podaj tytuł i opis quizu w obu językach."
            >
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
            </FormSection>

            <FormSection
              title="Ustawienia quizu"
              description="Wybierz poziom trudności i określ próg zaliczenia."
            >
              <QuizSettings
                levels={levels}
                toggleLevel={toggleLevel}
                passingScore={passingScore}
                setPassingScore={setPassingScore}
                disabled={pending}
              />
            </FormSection>
          </Box>

          <FormSection
            title="Pytania i odpowiedzi"
            description="Dodaj pytania i zaznacz jedną prawidłową odpowiedź dla każdego z nich."
          >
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
          </FormSection>
        </Box>

        {error && (
          <Alert severity="error" sx={{ borderRadius: 2 }}>
            {error}
          </Alert>
        )}
      </PageLayout>
    </FormBase>
  )
}
