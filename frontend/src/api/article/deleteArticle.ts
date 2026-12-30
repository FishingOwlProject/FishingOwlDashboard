import { authFetch } from "../authFetch"

export type DeleteArticleArguments = {
  id: number
}

export const deleteArticle = async ({
  id,
}: DeleteArticleArguments) => {
  const endpoint = `/api/v1/articles/${id}`

  
  const response = await authFetch(endpoint, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json'
    }
  })

  if(!response.ok) {
    throw new Error('Something went wrong')
  }
}
