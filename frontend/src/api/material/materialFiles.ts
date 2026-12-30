import { getApiUrl } from '../../Api/getApiUrl'

export type MaterialType = 'pdf' | 'video'

export type MaterialLevel = 'beginner' | 'advanced'

export type MaterialFile = {
  id: number
  title: string
  description: string
  type: MaterialType
  file_url: string
  levels: MaterialLevel[]
  is_published: boolean
  created_at: string
}

export type MaterialVersions = {
  pl: MaterialFile
  en: MaterialFile
}

export const materialFilesQueryKey = [
  'material-files',
] as const

const materialsUrl =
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

export async function fetchMaterialFiles(): Promise<
  MaterialFile[]
> {
  const response = await fetch(
    `${materialsUrl}/admin/files?language=pl`,
    {
      headers: getAuthHeaders(),
    },
  )

  if (!response.ok) {
    throw new Error(
      'Nie udało się pobrać listy materiałów.',
    )
  }

  return response.json()
}

export async function fetchMaterialById(
  id: number,
  language: 'pl' | 'en',
): Promise<MaterialFile> {
  const response = await fetch(
    `${materialsUrl}/admin/files/${id}?language=${language}`,
    {
      headers: getAuthHeaders(),
    },
  )

  if (!response.ok) {
    throw new Error(
      'Nie udało się pobrać materiału.',
    )
  }

  return response.json()
}

export async function fetchMaterialVersions(
  id: number,
): Promise<MaterialVersions> {
  const [pl, en] = await Promise.all([
    fetchMaterialById(id, 'pl'),
    fetchMaterialById(id, 'en'),
  ])

  return { pl, en }
}

export async function updateMaterialPublicationStatus(
  id: number,
  isPublished: boolean,
): Promise<{
  id: number
  is_published: boolean
}> {
  const response = await fetch(
    `${materialsUrl}/${id}/publication`,
    {
      method: 'PATCH',
      headers: {
        ...getAuthHeaders(),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        is_published: isPublished,
      }),
    },
  )

  if (!response.ok) {
    throw new Error(
      'Nie udało się zmienić statusu publikacji.',
    )
  }

  return response.json()
}

export async function deleteMaterialFile(
  id: number,
): Promise<{
  id: number
  file_cleanup_failed: boolean
}> {
  const response = await fetch(
    `${materialsUrl}/${id}`,
    {
      method: 'DELETE',
      headers: getAuthHeaders(),
    },
  )

  if (!response.ok) {
    throw new Error(
      'Nie udało się usunąć materiału.',
    )
  }

  return response.json()
}