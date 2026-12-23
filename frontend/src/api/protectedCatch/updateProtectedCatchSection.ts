import { getApiUrl } from "../getApiUrl.ts"
import type { ProtectedCatchUpdate } from "./protectedCatchUpdateSchema.ts"

export type UpdateProtectedCatchSectionArguments = {
  id: number
  data: ProtectedCatchUpdate
}

export const updateProtectedCatchSection = async ({
  id,
  data,
}: UpdateProtectedCatchSectionArguments): Promise<void> => {
  const endpoint = `${getApiUrl()}/api/v1/protectedCatches/${id}`
  
  
  const response = await fetch(endpoint,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    }
  )

  if (!response.ok) {
    const error = await response.json().catch(() => null)

    throw new Error(
      error?.detail ?? 'Nie udało się zaktualizować sekcji'
    )
  }
}