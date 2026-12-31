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
    <PageLayout
      title={isEditing ? 'Edytuj quiz' : 'Nowy quiz'}
      description="Przygotuj quiz edukacyjny, skonfiguruj jego poziom i dodaj pytania."
    >
      <FormBase
        onSubmit={handleSubmit}
        loading={pending}
        buttonText={isEditing ? 'Zapisz zmiany' : 'Utwórz quiz'}
        cancelTo={isEditing ? '/quiz' : undefined}
        useMultipartFormData={false}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 4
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
              useBorder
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
        
        <Box>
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
      </FormBase>
    </PageLayout>
  )
}
