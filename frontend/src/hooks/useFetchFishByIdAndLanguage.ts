import { useQuery } from "@tanstack/react-query"
import type { Fish } from "../api/fish/fishSchema"
import { fetchFishByIdAndLanguage } from "../api/fish/fetchFishByIdAndLanguage"

export const useFetchFishById = (id: number, language: string) => {
  
  const query = useQuery<Fish>({
    queryKey: ['fish'],
    queryFn: async () => await fetchFishByIdAndLanguage(language, id),
  })

  return {
    query,
  }
}