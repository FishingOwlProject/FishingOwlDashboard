import { authFetch } from '../authFetch'
import { ensureSessionOk } from '../ensureSessionOk'

export type MaterialType = 'pdf' | 'video'

export type MaterialLevel = 'beginner' | 'advanced'

export type MaterialLevelFilter = MaterialLevel | 'all' 

export type MaterialFile = {
  id: number
  title: string
  description: string
  type: MaterialType
  file_name: string | null
  file_url: string
  levels: MaterialLevel[]
  is_published: boolean
  created_at: string | null
}

export type MaterialVersions = {
  pl: MaterialFile
  en: MaterialFile
}

export const materialFilesQueryKey = ['material-files'] as const

const materialsPath = '/api/v1/education-materials'

export async function fetchMaterialFiles(): Promise<MaterialFile[]> {
  const response = await authFetch(`${materialsPath}/admin/materials?language=pl`)
  await ensureSessionOk(response, 'Nie udało się pobrać listy materiałów.')

  return response.json()
}

export async function fetchMaterialById(
  id: number,
  language: 'pl' | 'en',
): Promise<MaterialFile> {
  const response = await authFetch(
    `${materialsPath}/admin/materials/${id}?language=${language}`,
  )
  await ensureSessionOk(response, 'Nie udało się pobrać materiału.')

  return response.json()
}

export async function fetchMaterialVersions(id: number): Promise<MaterialVersions> {
  const [pl, en] = await Promise.all([
    fetchMaterialById(id, 'pl'),
    fetchMaterialById(id, 'en'),
  ])

  return { pl, en }
}

// Works for drafts too: a plain link would not send the token.
export async function fetchMaterialBlob(fileName: string): Promise<Blob> {
  const response = await authFetch(
    `${materialsPath}/admin/file/${encodeURIComponent(fileName)}`,
  )
  await ensureSessionOk(response, 'Nie udało się pobrać pliku.')

  return response.blob()
}

export async function updateMaterialPublicationStatus(
  id: number,
  isPublished: boolean,
): Promise<{ id: number; is_published: boolean }> {
  const response = await authFetch(`${materialsPath}/${id}/publication`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ is_published: isPublished }),
  })
  await ensureSessionOk(response, 'Nie udało się zmienić statusu publikacji.')

  return response.json()
}

export async function deleteMaterialFile(
  id: number,
): Promise<{ id: number; file_cleanup_failed: boolean }> {
  const response = await authFetch(`${materialsPath}/${id}`, { method: 'DELETE' })
  await ensureSessionOk(response, 'Nie udało się usunąć materiału.')

  return response.json()
}
