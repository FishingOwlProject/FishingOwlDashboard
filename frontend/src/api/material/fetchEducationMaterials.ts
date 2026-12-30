
import { getApiUrl } from '../../Api/getApiUrl'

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

export async function fetchEducationMaterials():
Promise<EducationMaterial[]> {
  const response = await fetch(
    `${materialsUrl}/admin/files?language=pl`,
    {
      headers: getAuthHeaders(),
    },
  )

  if (!response.ok) {
    throw new Error(
      'Nie udało się pobrać listy materiałów edukacyjnych.',
    )
  }

  return response.json()
}
