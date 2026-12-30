import { authFetch } from "../authFetch"
import type { FishResponse } from "./fishSchema"

export const fetchFishByIdAndLanguage = async (language: string, id: number): Promise<FishResponse> => {
  const response = await authFetch(`/api/v1/fish/admin/${id}?language=${language}`)
  const json = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(json?.details?.[0]?.message ?? json?.detail?.[0]?.msg ?? json?.detail ?? 'Failed to fetch fish')
  }

  return json
}
