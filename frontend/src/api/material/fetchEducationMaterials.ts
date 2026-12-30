
import { authFetch } from '../authFetch'

export type EducationMaterial = {
  id: number
  type: 'pdf' | 'video'
  is_published: boolean
  title: string
  description: string
  image_url: string | null
  file_name: string | null
  file_url: string | null
  duration_minutes: number | null
  levels: ('beginner' | 'advanced')[]
  is_favorite: boolean
}

export const educationMaterialsQueryKey = [
  'education-materials',
] as const

export async function fetchEducationMaterials():
Promise<EducationMaterial[]> {
  const response = await authFetch(
  '/api/v1/education-materials/admin/materials?language=pl',
  )

  if (!response.ok) {
    throw new Error(
      'Nie udało się pobrać listy materiałów edukacyjnych.',
    )
  }

  return response.json()
}
