import { useQuery } from "@tanstack/react-query"
import { useLanguage } from "../../../hooks/useLanguage"
import { fetchFish } from "../../../api/fish/fetchFish"
import type { Fish } from "../../../api/fish/fishSchema"

export const useFetchFish = () => {
  const language  = useLanguage()
  
  const { data, isError, error } = useQuery<Fish[]>({
    queryKey: ['fish'],
    queryFn: async () => await fetchFish(language),
  })

  return {
    data,
    isError,
    error,
  }
}