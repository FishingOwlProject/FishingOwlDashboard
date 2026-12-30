import { authFetch } from "../authFetch"

export const deleteFish = async (id: number) => {
  const response = await authFetch(`/api/v1/fish/${id}`, {
    method: 'DELETE'
  })

  if (!response.ok) {
    throw new Error("Something wen't wrong")
  }
}
