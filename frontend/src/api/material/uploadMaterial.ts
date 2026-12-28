import { getApiUrl } from '../../Api/getApiUrl'
import type { MaterialType } from '../../api/material/materialFiles'


type UploadedMaterial = {
  id: number
  type: MaterialType
  file_url: string
  file_cleanup_failed?: boolean
}

const materialsUrl = `${getApiUrl()}/api/v1/education-materials`

async function sendMaterial(
  url: string,
  method: 'POST' | 'PUT',
  form: FormData,
): Promise<UploadedMaterial> {
  const token = localStorage.getItem('auth-token')

  if (!token) {
    throw new Error(
      'Sesja wygasła. Zaloguj się ponownie.',
    )
  }

  const file = form.get('file')

  if (file instanceof File && !file.name) {
    form.delete('file')
  }

  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: form,
  })

  const body = await response.json().catch(() => null)

  if (!response.ok) {
    const detail =
      body?.details?.[0]?.message ??
      body?.detail

    throw new Error(
      typeof detail === 'string'
        ? detail
        : 'Nie udało się zapisać materiału.',
    )
  }

  return body as UploadedMaterial
}

export async function uploadMaterial(
  form: FormData,
): Promise<UploadedMaterial> {
  return sendMaterial(
    materialsUrl,
    'POST',
    form,
  )
}

export async function updateMaterial(
  id: number,
  form: FormData,
): Promise<UploadedMaterial> {
  return sendMaterial(
    `${materialsUrl}/${id}`,
    'PUT',
    form,
  )
}