import type { ZodType } from 'zod'
import type { Language } from '../hooks/useLanguage'
import { authFetch } from './authFetch'

export type FishingLanguage = 'pl' | 'en'

export type FishingTranslationPayload = {
  title: string
  content: string
  language: FishingLanguage
}

type FishingFilters = {
  language?: Language
  publication_status?: 'published' | 'unpublished' | 'all'
  fishing_method_id?: number
  fishing_technique_id?: number
}

const handleApiError = async (response: Response) => {
  const error = await response.json().catch(() => null)

  const message =
    error?.details?.[0]?.message ??
    error?.detail ??
    'Wystąpił błąd podczas komunikacji z serwerem.'

  throw new Error(message)
}

export const createFishingApi = <
  TResponse,
  TCreate,
  TUpdate,
>(
  endpoint: string,
  schema: ZodType<TResponse>,
) => {
  const basePath = `/api/v1/${endpoint}`

  const fetchAll = async (
    filters: FishingFilters = {},
  ): Promise<TResponse[]> => {
    const params = new URLSearchParams()

    params.set('language', filters.language ?? 'all')

    params.set(
      'publication_status',
      filters.publication_status ?? 'all',
    )

    if (filters.fishing_method_id !== undefined) {
      params.set(
        'fishing_method_id',
        String(filters.fishing_method_id),
      )
    }

    if (filters.fishing_technique_id !== undefined) {
      params.set(
        'fishing_technique_id',
        String(filters.fishing_technique_id),
      )
    }

    const response = await authFetch(
      `${basePath}/admin?${params.toString()}`,
    )

    if (!response.ok) {
      await handleApiError(response)
    }

    const data = await response.json()

    return schema.array().parse(data)
  }

  const fetchById = async (
    id: number,
    language: FishingLanguage,
  ): Promise<TResponse | null> => {
    const response = await authFetch(
      `${basePath}/admin/${id}?language=${language}`,
    )

    if (response.status === 404) {
      return null
    }

    if (!response.ok) {
      await handleApiError(response)
    }

    const data = await response.json()

    return schema.parse(data)
  }

  const create = async (
    payload: TCreate,
  ): Promise<TResponse> => {
    const response = await authFetch(basePath, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      await handleApiError(response)
    }

    const data = await response.json()

    return schema.parse(data)
  }

  const createTranslation = async (
    id: number,
    payload: FishingTranslationPayload,
  ): Promise<TResponse> => {
    const response = await authFetch(
      `${basePath}/${id}/translations`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      },
    )

    if (!response.ok) {
      await handleApiError(response)
    }

    const data = await response.json()

    return schema.parse(data)
  }

  const update = async (
    id: number,
    payload: TUpdate,
  ): Promise<TResponse> => {
    const response = await authFetch(`${basePath}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      await handleApiError(response)
    }

    const data = await response.json()

    return schema.parse(data)
  }

  const remove = async (id: number): Promise<void> => {
    const response = await authFetch(`${basePath}/${id}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      await handleApiError(response)
    }
  }

  const togglePublication = async (
    id: number,
    language: FishingLanguage,
  ): Promise<void> => {
    const response = await authFetch(
      `${basePath}/${id}/publication?language=${language}`,
      {
        method: 'PATCH',
      },
    )

    if (!response.ok) {
      await handleApiError(response)
    }
  }

  return {
    fetchAll,
    fetchById,
    create,
    createTranslation,
    update,
    remove,
    togglePublication,
  }
}
