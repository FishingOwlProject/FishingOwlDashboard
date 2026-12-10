import { getApiUrl } from '../getApiUrl'

export type MaterialFile = {
  id: number
  title: string
  type: string
  file_url: string
  image_url: string | null
}

type EducationMaterial = Omit<MaterialFile, 'file_url'> & {
  file_url: string | null
}

export const materialFilesQueryKey = ['material-files'] as const

const materialsUrl = `${getApiUrl()}/api/v1/education-materials`

export async function fetchMaterialFiles(): Promise<MaterialFile[]> {
  const response = await fetch(`${materialsUrl}?language=pl&material_type=all`)

  if (!response.ok) {
    throw new Error('Nie udało się pobrać listy materiałów.')
  }

  const materials: EducationMaterial[] = await response.json()

  return materials.filter(
    (material): material is MaterialFile => Boolean(material.file_url),
  )
}

export async function deleteMaterialFile(id: number): Promise<{
  id: number
  file_cleanup_failed: boolean
}> {
  const response = await fetch(`${materialsUrl}/${id}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error('Nie udało się usunąć materiału.')
  }

  return response.json()
}

export async function updateMaterialThumbnail(
  id: number,
  file: File | null,
): Promise<{ image_url: string | null; file_cleanup_failed: boolean }> {
  const url = `${materialsUrl}/${id}/thumbnail`
  let response: Response

  if (file) {
    const body = new FormData()
    body.append('thumbnail', file)
    response = await fetch(url, { method: 'PUT', body })
  } else {
    response = await fetch(url, { method: 'DELETE' })
  }

  const result = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(
      result?.details?.[0]?.message ?? 'Nie udało się zmienić miniatury.',
    )
  }

  return result
}
