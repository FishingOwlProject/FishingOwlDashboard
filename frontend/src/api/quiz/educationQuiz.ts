
import { getApiUrl } from '../../Api/getApiUrl'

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
  is_favorite: boolean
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

const quizzesUrl =
  `${getApiUrl()}/api/v1/education-materials`

function getAuthHeaders() {
  const token = localStorage.getItem('auth-token')

  if (!token) {
    throw new Error(
      'Sesja wygasła. Zaloguj się ponownie.',
    )
  }

  return {
    Authorization: `Bearer ${token}`,
  }
}

export async function fetchEducationQuizzes():
Promise<EducationQuiz[]> {
  const response = await fetch(
    `${quizzesUrl}/admin/quizzes?language=pl`,
    {
      headers: getAuthHeaders(),
    },
  )

  if (!response.ok) {
    throw new Error(
      'Nie udało się pobrać listy quizów.',
    )
  }

  return response.json()
}

export async function fetchEducationQuiz(
  id: number,
): Promise<EducationQuizDetails> {
  const response = await fetch(
    `${quizzesUrl}/admin/quizzes/${id}`,
    {
      headers: getAuthHeaders(),
    },
  )

  if (!response.ok) {
    throw new Error(
      'Nie udało się pobrać szczegółów quizu.',
    )
  }

  return response.json()
}

export async function updateEducationQuiz(
  id: number,
  data: EducationQuizInput,
): Promise<void> {
  const response = await fetch(`${quizzesUrl}/${id}/quiz`, {
    method: 'PUT',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => null)

    let message = 'Nie udało się zaktualizować quizu.'

    if (typeof errorData?.detail === 'string') {
      message = errorData.detail
    } else if (Array.isArray(errorData?.detail)) {
      message = errorData.detail
        .map((item: { msg?: string; loc?: (string | number)[] }) =>
          `${item.loc?.join('.') ?? 'Pole'}: ${item.msg ?? 'Nieprawidłowa wartość'}`,
        )
        .join('\n')
    }

    throw new Error(message)
  }
}
export async function updateEducationQuizPublicationStatus(
  id: number,
  is_published: boolean,
): Promise<{ id: number; is_published: boolean }> {
  const response = await fetch(
    `${quizzesUrl}/${id}/publication`,
    {
      method: 'PATCH',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        is_published,
      }),
    },
  )

  if (!response.ok) {
    const errorData = await response.json().catch(() => null)

    throw new Error(
      typeof errorData?.detail === 'string'
        ? errorData.detail
        : 'Nie udało się zmienić statusu publikacji quizu.',
    )
  }

  return response.json()
}

export async function deleteEducationQuiz(
  id: number,
): Promise<{ id: number; file_cleanup_failed: boolean }> {
  const response = await fetch(
    `${quizzesUrl}/${id}`,
    {
      method: 'DELETE',
      headers: getAuthHeaders(),
    },
  )

  if (!response.ok) {
    const errorData = await response.json().catch(() => null)

    throw new Error(
      typeof errorData?.detail === 'string'
        ? errorData.detail
        : 'Nie udało się usunąć quizu.',
    )
  }

  return response.json()
}

export async function createEducationQuiz(
  data: EducationQuizInput,
): Promise<void> {
  const response = await fetch(`${quizzesUrl}/quiz`, {
    method: 'POST',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => null)

    let message = 'Nie udało się utworzyć quizu.'

    if (typeof errorData?.detail === 'string') {
      message = errorData.detail
    } else if (Array.isArray(errorData?.detail)) {
      message = errorData.detail
        .map((item: { msg?: string; loc?: (string | number)[] }) =>
          `${item.loc?.join('.') ?? 'Pole'}: ${item.msg ?? 'Nieprawidłowa wartość'}`,
        )
        .join('\n')
    }

    throw new Error(message)
  }
}