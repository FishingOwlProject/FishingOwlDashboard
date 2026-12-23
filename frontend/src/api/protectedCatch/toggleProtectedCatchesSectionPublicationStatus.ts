import { getApiUrl } from "../getApiUrl"

export type ToggleProtectedCatchSectionPublicationStatusArguments = {
  id: number
}

export const toggleProtectedCatchSectionPublicationStatus = async ({
  id,
}: ToggleProtectedCatchSectionPublicationStatusArguments): Promise<void> => {
  const endpoint = `${getApiUrl()}/api/v1/protectedCatches/${id}/publication`

  const response = await fetch(endpoint, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error('Something went wrong')
  }
}
