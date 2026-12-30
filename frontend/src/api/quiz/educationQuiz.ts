import { authFetch } from '../../Api/authFetch'
import { ensureSessionOk } from '../ensureSessionOk'

export type QuizLevel = 'beginner' | 'advanced'

export type EducationQuiz = {
  id: number
  type: 'quiz'
  is_published: boolean
  title: string
  description: string
  image_url: string | null
  file_name: string | null
  file_url: string | null
  duration_minutes: number | null
  levels: QuizLevel[]
  created_at: string | null
}

export type EducationQuizOption = {
  id: number
  content_pl: string
  content_en: string
  is_correct: boolean
}

export type EducationQuizQuestion = {
  id: number
  content_pl: string
  content_en: string
  options: EducationQuizOption[]
}

export type EducationQuizDetails = {
  id: number
  title_pl: string
  description_pl: string
  title_en: string
  description_en: string
  levels: QuizLevel[]
  passing_score: number
  questions: EducationQuizQuestion[]
}

export type EducationQuizInput = {
  title_pl: string
  description_pl: string
  title_en: string
  description_en: string
  levels: QuizLevel[]
  passing_score: number
  questions: {
    content_pl: string
    content_en: string
    options: {
      content_pl: string
      content_en: string
      is_correct: boolean
    }[]
  }[]
}

export const educationQuizzesQueryKey = [
  'education-quizzes',
] as const

const quizzesPath = '/api/v1/education-materials'

const jsonRequest = (method: 'POST' | 'PUT' | 'PATCH', data: unknown): RequestInit => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
})

export async function fetchEducationQuizzes(): Promise<EducationQuiz[]> {
  const response = await authFetch(`${quizzesPath}/admin/quizzes?language=pl`)
  await ensureSessionOk(response, 'Nie udało się pobrać listy quizów.')

  return response.json()
}

export async function fetchEducationQuiz(id: number): Promise<EducationQuizDetails> {
  const response = await authFetch(`${quizzesPath}/admin/quizzes/${id}`)
  await ensureSessionOk(response, 'Nie udało się pobrać szczegółów quizu.')

  return response.json()
}

export async function createEducationQuiz(data: EducationQuizInput): Promise<void> {
  const response = await authFetch(`${quizzesPath}/quiz`, jsonRequest('POST', data))
  await ensureSessionOk(response, 'Nie udało się utworzyć quizu.')
}

export async function updateEducationQuiz(
  id: number,
  data: EducationQuizInput,
): Promise<void> {
  const response = await authFetch(`${quizzesPath}/${id}/quiz`, jsonRequest('PUT', data))
  await ensureSessionOk(response, 'Nie udało się zaktualizować quizu.')
}

export async function updateEducationQuizPublicationStatus(
  id: number,
  is_published: boolean,
): Promise<{ id: number; is_published: boolean }> {
  const response = await authFetch(
    `${quizzesPath}/${id}/publication`,
    jsonRequest('PATCH', { is_published }),
  )
  await ensureSessionOk(response, 'Nie udało się zmienić statusu publikacji quizu.')

  return response.json()
}

export async function deleteEducationQuiz(
  id: number,
): Promise<{ id: number; file_cleanup_failed: boolean }> {
  const response = await authFetch(`${quizzesPath}/${id}`, { method: 'DELETE' })
  await ensureSessionOk(response, 'Nie udało się usunąć quizu.')

  return response.json()
}
