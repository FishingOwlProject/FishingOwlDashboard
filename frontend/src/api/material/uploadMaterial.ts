import { authFetch } from "../authFetch"
import { ensureSessionOk } from "../ensureSessionOk"
import type { MaterialType } from "./materialFiles"

type UploadedMaterial = {
  id: number
  type: MaterialType
  file_url: string
  file_cleanup_failed?: boolean
}

const materialsPath = '/api/v1/education-materials'

async function sendMaterial(
  path: string,
  method: 'POST' | 'PUT',
  form: FormData,
): Promise<UploadedMaterial> {
  const file = form.get('file')
  if (file instanceof File && !file.name) form.delete('file')

  const response = await authFetch(path, { method, body: form })
  await ensureSessionOk(response, 'Nie udało się zapisać materiału.')

  return response.json()
}

export const uploadMaterial = (form: FormData) =>
  sendMaterial(materialsPath, 'POST', form)

export const updateMaterial = (id: number, form: FormData) =>
  sendMaterial(`${materialsPath}/${id}`, 'PUT', form)