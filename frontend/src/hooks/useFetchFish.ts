import { useQuery } from "@tanstack/react-query"
import { useLanguage } from "./useLanguage"
import type { Fish } from "../api/fish/fishSchema"
import { fetchFish } from "../api/fish/fetchFish"

export const useFetchFish = () => {
  const language  = useLanguage()
  
  const query = useQuery<Fish[]>({
    queryKey: ['fish'],
    queryFn: async () => await fetchFish(language),
  })

  return query
}