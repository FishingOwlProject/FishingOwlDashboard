import { getApiUrl } from '../getApiUrl'

type UploadedMaterial = {
  id: number
  type: 'pdf' | 'video' | 'image'
  file_url: string
}

export async function uploadMaterial(form: FormData): Promise<UploadedMaterial> {
  const response = await fetch(`${getApiUrl()}/api/v1/education-materials`, {
    method: 'POST',
    body: form,
  })

  const body = await response.json().catch(() => null)

  if (!response.ok) {
    const detail = body?.details?.[0]?.message ?? body?.detail
    throw new Error(
      typeof detail === 'string' ? detail : `Błąd wysyłania (${response.status}).`,
    )
  }

  return body as UploadedMaterial
}