
import { useState, type FormEvent } from 'react'

import {
  Alert,
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  FormGroup,
  IconButton,
  Radio,
  Stack,
  TextField,
  Typography,
} from '@mui/material'

import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/Delete'

import { useQueryClient } from '@tanstack/react-query'
import { useSaveSuccess } from '../../Components/Alerts/SaveSuccessProvider'

import {
  educationQuizzesQueryKey,
  type EducationQuizDetails,
  type QuizLevel,
  updateEducationQuiz,
  createEducationQuiz,
} from '../../api/quiz/educationQuiz'

import FormBase from '../../Components/Form/FormBase'
import FormRow from '../../Components/Form/FormRow'

type QuizFormProps = {
  initial?: EducationQuizDetails
}

type QuizOption = {
  content_pl: string
  content_en: string
  is_correct: boolean
}

type QuizQuestion = {
  content_pl: string
  content_en: string
  options: QuizOption[]
}

function createQuestion(): QuizQuestion {
  return {
    content_pl: '',
    content_en: '',
    options: [
      { content_pl: '', content_en: '', is_correct: true },
      { content_pl: '', content_en: '', is_correct: false },
    ],
  }
}

export default function QuizForm({ initial }: QuizFormProps) {
  const queryClient = useQueryClient()
  const { goToTable } = useSaveSuccess()

  const isEditing = Boolean(initial)

  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')

  const [titlePl, setTitlePl] = useState(initial?.title_pl ?? '')
  const [descriptionPl, setDescriptionPl] = useState(
    initial?.description_pl ?? '',
  )

  const [titleEn, setTitleEn] = useState(initial?.title_en ?? '')
  const [descriptionEn, setDescriptionEn] = useState(
    initial?.description_en ?? '',
  )

  const [levels, setLevels] = useState<QuizLevel[]>(
    initial?.levels ?? ['beginner'],
  )

  const [passingScore, setPassingScore] = useState(
    String(initial?.passing_score ?? 70),
  )

  const [questions, setQuestions] = useState<QuizQuestion[]>(
    initial
      ? initial.questions.map((question) => ({
          content_pl: question.content_pl,
          content_en: question.content_en,
          options: question.options.map((option) => ({
            content_pl: option.content_pl,
            content_en: option.content_en,
            is_correct: option.is_correct,
          })),
        }))
      : [createQuestion()],
  )

  function updateQuestion(
    questionIndex: number,
    field: 'content_pl' | 'content_en',
    value: string,
  ) {
    setQuestions((previous) =>
      previous.map((question, index) =>
        index === questionIndex
          ? { ...question, [field]: value }
          : question,
      ),
    )
  }

  function updateOption(
    questionIndex: number,
    optionIndex: number,
    field: 'content_pl' | 'content_en',
    value: string,
  ) {
    setQuestions((previous) =>
      previous.map((question, index) =>
        index === questionIndex
          ? {
              ...question,
              options: question.options.map((option, currentIndex) =>
                currentIndex === optionIndex
                  ? { ...option, [field]: value }
                  : option,
              ),
            }
          : question,
      ),
    )
  }

  function setCorrectOption(
    questionIndex: number,
    optionIndex: number,
  ) {
    setQuestions((previous) =>
      previous.map((question, index) =>
        index === questionIndex
          ? {
              ...question,
              options: question.options.map((option, currentIndex) => ({
                ...option,
                is_correct: currentIndex === optionIndex,
              })),
            }
          : question,
      ),
    )
  }

  function addQuestion() {
    setQuestions((previous) => [...previous, createQuestion()])
  }

  function removeQuestion(index: number) {
    setQuestions((previous) =>
      previous.filter((_, questionIndex) => questionIndex !== index),
    )
  }

  function addOption(questionIndex: number) {
    setQuestions((previous) =>
      previous.map((question, index) =>
        index === questionIndex
          ? {
              ...question,
              options: [
                ...question.options,
                {
                  content_pl: '',
                  content_en: '',
                  is_correct: false,
                },
              ],
            }
          : question,
      ),
    )
  }

  function removeOption(questionIndex: number, optionIndex: number) {
    setQuestions((previous) =>
      previous.map((question, index) =>
        index === questionIndex
          ? {
              ...question,
              options: question.options.filter(
                (_, currentIndex) => currentIndex !== optionIndex,
              ),
            }
          : question,
      ),
    )
  }

  function toggleLevel(level: QuizLevel) {
    setLevels((previous) =>
      previous.includes(level)
        ? previous.filter((item) => item !== level)
        : [...previous, level],
    )
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (pending) return

    setError('')

    if (!titlePl.trim() || !titleEn.trim()) {
      setError('Uzupełnij tytuły quizu w obu językach.')
      return
    }

    if (!descriptionPl.trim() || !descriptionEn.trim()) {
      setError('Uzupełnij opisy quizu w obu językach.')
      return
    }

    if (levels.length === 0) {
      setError('Wybierz przynajmniej jeden poziom trudności.')
      return
    }

    const parsedPassingScore = Number(passingScore)

    if (
      passingScore.trim() === '' ||
      !Number.isInteger(parsedPassingScore) ||
      parsedPassingScore < 0 ||
      parsedPassingScore > 100
    ) {
      setError('Próg zaliczenia musi wynosić od 0 do 100.')
      return
    }

    if (questions.length === 0) {
      setError('Quiz musi zawierać przynajmniej jedno pytanie.')
      return
    }

    for (let index = 0; index < questions.length; index++) {
      const question = questions[index]

      if (!question.content_pl.trim() || !question.content_en.trim()) {
        setError(`Uzupełnij treść pytania ${index + 1} w obu językach.`)
        return
      }

      if (question.options.length < 2) {
        setError(`Pytanie ${index + 1} musi mieć minimum dwie odpowiedzi.`)
        return
      }

      if (
        question.options.some(
          (option) =>
            !option.content_pl.trim() || !option.content_en.trim(),
        )
      ) {
        setError(`Uzupełnij wszystkie odpowiedzi w pytaniu ${index + 1}.`)
        return
      }

      if (
        question.options.filter((option) => option.is_correct).length !== 1
      ) {
        setError(
          `Pytanie ${index + 1} musi mieć dokładnie jedną poprawną odpowiedź.`,
        )
        return
      }
    }

    setPending(true)

    try {
      const quizData = {
        title_pl: titlePl,
        description_pl: descriptionPl,
        title_en: titleEn,
        description_en: descriptionEn,
        levels,
        passing_score: parsedPassingScore,
        questions,
      }

      if (initial) {
        await updateEducationQuiz(initial.id, quizData)

        await queryClient.invalidateQueries({
          queryKey: ['quiz-editor', initial.id],
          refetchType: 'none',
        })
      } else {
        await createEducationQuiz(quizData)
      }

      await queryClient.invalidateQueries({
        queryKey: educationQuizzesQueryKey,
      })

      await goToTable(
        '/quiz',
        isEditing
          ? 'Quiz został zaktualizowany.'
          : 'Quiz został utworzony.',
      )
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : isEditing
            ? 'Nie udało się zaktualizować quizu.'
            : 'Nie udało się utworzyć quizu.',
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <FormBase
        onSubmit={handleSubmit}
        loading={pending}
        buttonText={isEditing ? 'Zapisz zmiany' : 'Utwórz quiz'}
        useMultipartFormData={false}
      >
        <Typography variant="h5">Wersja polska</Typography>

        <FormRow>
          <TextField
            label="Tytuł po polsku"
            value={titlePl}
            onChange={(event) => setTitlePl(event.target.value)}
            disabled={pending}
            required
            fullWidth
            slotProps={{ htmlInput: { maxLength: 255 } }}
          />
        </FormRow>

        <FormRow>
          <TextField
            label="Opis po polsku"
            value={descriptionPl}
            onChange={(event) => setDescriptionPl(event.target.value)}
            disabled={pending}
            multiline
            minRows={3}
            required
            fullWidth
          />
        </FormRow>

        <Divider />

        <Typography variant="h5">Wersja angielska</Typography>

        <FormRow>
          <TextField
            label="Tytuł po angielsku"
            value={titleEn}
            onChange={(event) => setTitleEn(event.target.value)}
            disabled={pending}
            required
            fullWidth
            slotProps={{ htmlInput: { maxLength: 255 } }}
          />
        </FormRow>

        <FormRow>
          <TextField
            label="Opis po angielsku"
            value={descriptionEn}
            onChange={(event) => setDescriptionEn(event.target.value)}
            disabled={pending}
            multiline
            minRows={3}
            required
            fullWidth
          />
        </FormRow>

        <Divider />

        <Typography variant="h5">Ustawienia quizu</Typography>

        <Box>
          <Typography sx={{ fontWeight: 600 }}>
            Poziom trudności
          </Typography>

          <FormGroup row>
            <FormControlLabel
              label="Początkujący"
              control={
                <Checkbox
                  checked={levels.includes('beginner')}
                  onChange={() => toggleLevel('beginner')}
                  disabled={pending}
                />
              }
            />

            <FormControlLabel
              label="Zaawansowany"
              control={
                <Checkbox
                  checked={levels.includes('advanced')}
                  onChange={() => toggleLevel('advanced')}
                  disabled={pending}
                />
              }
            />
          </FormGroup>
        </Box>

        <TextField
          label="Próg zaliczenia (%)"
          type="number"
          value={passingScore}
          onChange={(event) => setPassingScore(event.target.value)}
          disabled={pending}
          required
          slotProps={{
            htmlInput: { min: 0, max: 100, step: 1 },
          }}
        />

        <Divider />

        <Typography variant="h5">Pytania i odpowiedzi</Typography>

        {questions.map((question, questionIndex) => (
          <Stack
            key={questionIndex}
            spacing={2}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              p: 3,
            }}
          >
            <Stack
              direction="row"
              sx={{ alignItems: 'center' }}
            >
              <Typography variant="h6">
                Pytanie {questionIndex + 1}
              </Typography>

              <Box sx={{ flexGrow: 1 }} />

              <IconButton
                color="error"
                onClick={() => removeQuestion(questionIndex)}
                disabled={pending}
                aria-label="Usuń pytanie"
              >
                <DeleteIcon />
              </IconButton>
            </Stack>

            <TextField
              label="Treść pytania po polsku"
              value={question.content_pl}
              onChange={(event) =>
                updateQuestion(questionIndex, 'content_pl', event.target.value)
              }
              disabled={pending}
              multiline
              required
              fullWidth
            />

            <TextField
              label="Treść pytania po angielsku"
              value={question.content_en}
              onChange={(event) =>
                updateQuestion(questionIndex, 'content_en', event.target.value)
              }
              disabled={pending}
              multiline
              required
              fullWidth
            />

            <Divider />

            <Typography sx={{ fontWeight: 600 }}>
              Odpowiedzi
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Zaznacz kółko przy jednej poprawnej odpowiedzi.
            </Typography>

            {question.options.map((option, optionIndex) => (
              <Stack
                key={optionIndex}
                spacing={1}
                sx={{
                  p: 2,
                  borderRadius: 1,
                  backgroundColor: 'action.hover',
                }}
              >
                <Stack
                  direction="row"
                  sx={{ alignItems: 'center' }}
                >
                  <Radio
                    checked={option.is_correct}
                    onChange={() =>
                      setCorrectOption(questionIndex, optionIndex)
                    }
                    disabled={pending}
                  />

                  <Typography sx={{ fontWeight: 600 }}>
                    Odpowiedź {optionIndex + 1}
                    {option.is_correct ? ' – poprawna' : ''}
                  </Typography>

                  <Box sx={{ flexGrow: 1 }} />

                  <IconButton
                    color="error"
                    onClick={() => removeOption(questionIndex, optionIndex)}
                    disabled={pending}
                    aria-label="Usuń odpowiedź"
                  >
                    <DeleteIcon />
                  </IconButton>
                </Stack>

                <TextField
                  label="Treść po polsku"
                  value={option.content_pl}
                  onChange={(event) =>
                    updateOption(
                      questionIndex,
                      optionIndex,
                      'content_pl',
                      event.target.value,
                    )
                  }
                  disabled={pending}
                  required
                  fullWidth
                />

                <TextField
                  label="Treść po angielsku"
                  value={option.content_en}
                  onChange={(event) =>
                    updateOption(
                      questionIndex,
                      optionIndex,
                      'content_en',
                      event.target.value,
                    )
                  }
                  disabled={pending}
                  required
                  fullWidth
                />
              </Stack>
            ))}

            <Button
              type="button"
              variant="outlined"
              startIcon={<AddIcon />}
              onClick={() => addOption(questionIndex)}
              disabled={pending}
            >
              Dodaj odpowiedź
            </Button>
          </Stack>
        ))}

        <Button
          type="button"
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={addQuestion}
          disabled={pending}
        >
          Dodaj pytanie
        </Button>
          {error && (
            <Alert severity="error">
              {error}
            </Alert>
          )}

      </FormBase>
    </>
  )
}
