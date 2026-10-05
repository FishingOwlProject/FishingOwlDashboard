import { useQuery } from "@tanstack/react-query"
import { useLanguage } from "./useLanguage"
import type { Fish } from "../api/fish/fishSchema"
import { fetchFishById } from "../api/fish/fetchFishById"

export const useFetchFishById = (id: number) => {
  const language  = useLanguage()
  
  const query = useQuery<Fish>({
    queryKey: ['fish'],
    queryFn: async () => await fetchFishById(language, id),
  })

  return {
    query,
    language,
  }
}