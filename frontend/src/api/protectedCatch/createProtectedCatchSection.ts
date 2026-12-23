import { getApiUrl } from '../getApiUrl'
import type { ProtectedCatchCreate } from './protectedCatchCreateSchema'

export const createProtectedCatchSection = async (
  data: ProtectedCatchCreate
): Promise<void> => {
  const endpoint = `${getApiUrl()}/api/v1/protectedCatches` 
  
  const response = await fetch(
    endpoint,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    }
  )

  if (!response.ok) {
    const error = await response.json().catch(() => null)

    throw new Error(
      error?.detail ?? 'Nie udało się utworzyć sekcji'
    )
  }
}