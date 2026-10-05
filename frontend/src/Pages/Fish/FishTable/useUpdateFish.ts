import { useNavigate } from "@tanstack/react-router"

export const useUpdateFish = () => {
  const navigate = useNavigate()
  
  const handleUpdate = (id: number | string) => {
    navigate({
      to: '/fish/$id/update',
      params: {
        id: String(id),
      },
    })
  }

  return {
    handleUpdate
  }
}