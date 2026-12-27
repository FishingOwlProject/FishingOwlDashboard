import { getApiUrl } from "../getApiUrl"

export type DeleteArticleArguments = {
  id: number
}

export const deleteArticle = async ({
  id,
}: DeleteArticleArguments) => {
  const endpoint = `${getApiUrl()}/api/v1/articles/${id}`

  
  const response = await fetch(endpoint, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json'
    }
  })

  if(!response.ok) {
    throw new Error('Something went wrong')
  }
}
