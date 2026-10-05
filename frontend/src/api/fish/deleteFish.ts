import { getApiUrl } from "../getApiUrl"

export const deleteFish = async (id: number) => {
  const response = await fetch(`${getApiUrl()}/api/v1/fish/${id}`, {
    method: 'DELETE'
  })
  
  if (!response.ok) {
    throw new Error("Something wen't wrong")
  }
}