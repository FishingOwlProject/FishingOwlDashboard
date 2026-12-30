import { authFetch } from "../authFetch"

export type ToggleArticlePublicationStatusArguments = {
  id: number
}

export const toggleArticlePublicationStatus = async ({
  id,
}: ToggleArticlePublicationStatusArguments): Promise<void> => {
  const endpoint = `/api/v1/articles/${id}/publication`

  const response = await authFetch(endpoint, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error('Something went wrong')
  }
}
