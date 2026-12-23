import { getApiUrl } from "../getApiUrl"

export type ReorderProtectedCatchSectionArguments = {
  id: number
  direction: 'up' | 'down'
}

export const reorderProtectedCatchesSection = async ({
  id,
  direction,
}: ReorderProtectedCatchSectionArguments): Promise<void> => {
  const endpoint = `${getApiUrl()}/api/v1/protectedCatches/${id}/reorder` 
  
  const response = await fetch(
    endpoint,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ direction }),
    }
  )

  if (!response.ok) {
    const error = await response.json().catch(() => null)

    throw new Error(
      error?.detail ?? 'Failed to reorder protected catch section'
    )
  }
}