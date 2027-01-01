import { useNavigate } from "@tanstack/react-router"

export const useUpdateFish = () => {
  const navigate = useNavigate()
  
  const handleUpdate = (
    id: number | string,
    language: string
  ) => {
    navigate({
      to: '/fish/$id/$language/update',
      params: {
        id: String(id),
        language: language 
      },
    })
  }

  return {
    handleUpdate
  }
}