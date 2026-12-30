
import { useState, type FormEvent } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import { useSaveSuccess } from '../Components/Alerts/SaveSuccessProvider'

import {
  educationQuizzesQueryKey,
  type EducationQuizDetails,
  type QuizLevel,
  updateEducationQuiz,
  createEducationQuiz,
} from '../api/quiz/educationQuiz'

import type {
  QuizOption,
  QuizQuestion,
} from '../types/QuizOption'

type UseQuizFormProps = {
  initial?: EducationQuizDetails
}

type QuizFormState = {
  isEditing: boolean
  pending: boolean
  error: string

  titlePl: string
  setTitlePl: (value: string) => void
  descriptionPl: string
  setDescriptionPl: (value: string) => void

  titleEn: string
  setTitleEn: (value: string) => void
  descriptionEn: string
  setDescriptionEn: (value: string) => void

  levels: QuizLevel[]
  toggleLevel: (level: QuizLevel) => void

  passingScore: string
  setPassingScore: (value: string) => void

  questions: QuizQuestion[]

  updateQuestion: (
    questionIndex: number,
    field: 'content_pl' | 'content_en',
    value: string,
  ) => void

  updateOption: (
    questionIndex: number,
    optionIndex: number,
    field: 'content_pl' | 'content_en',
    value: string,
  ) => void

  setCorrectOption: (
    questionIndex: number,
    optionIndex: number,
  ) => void

  addQuestion: () => void
  removeQuestion: (index: number) => void
  addOption: (questionIndex: number) => void
  removeOption: (questionIndex: number, optionIndex: number) => void

  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>
}

function createQuestion(): QuizQuestion {
  return {
    content_pl: '',
    content_en: '',
    options: [
      {
        content_pl: '',
        content_en: '',
        is_correct: true,
      },
      {
        content_pl: '',
        content_en: '',
        is_correct: false,
      },
    ],
  }
}

export function useQuizForm({
  initial,
}: UseQuizFormProps): QuizFormState {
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
    setQuestions((previous) => [
      ...previous,
      createQuestion(),
    ])
  }

  function removeQuestion(index: number) {
    setQuestions((previous) =>
      previous.filter((_, questionIndex) => questionIndex !== index),
    )
  }

  function addOption(questionIndex: number) {
    const newOption: QuizOption = {
      content_pl: '',
      content_en: '',
      is_correct: false,
    }

    setQuestions((previous) =>
      previous.map((question, index) =>
        index === questionIndex
          ? {
              ...question,
              options: [...question.options, newOption],
            }
          : question,
      ),
    )
  }

  function removeOption(
    questionIndex: number,
    optionIndex: number,
  ) {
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

  // Pozwala zaznaczyć i odznaczyć każdy poziom niezależnie.
  function toggleLevel(level: QuizLevel) {
    setLevels((previous) =>
      previous.includes(level)
        ? previous.filter((item) => item !== level)
        : [...previous, level],
    )
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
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
        setError(
          `Uzupełnij treść pytania ${index + 1} w obu językach.`,
        )
        return
      }

      if (question.options.length < 2) {
        setError(
          `Pytanie ${index + 1} musi mieć minimum dwie odpowiedzi.`,
        )
        return
      }

      if (
        question.options.some(
          (option) =>
            !option.content_pl.trim() ||
            !option.content_en.trim(),
        )
      ) {
        setError(
          `Uzupełnij wszystkie odpowiedzi w pytaniu ${index + 1}.`,
        )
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

  return {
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
  }
}
