import { useQuery } from "@tanstack/react-query"
import { fetchFishByIdAndLanguage } from "../api/fish/fetchFishByIdAndLanguage"
import type { Fish } from "../api/fish/fishSchema"

export const useFetchFishById = (id: number, language: string) => {
  
  const query = useQuery<Fish>({
    queryKey: ['fish'],
    queryFn: async () => await fetchFishByIdAndLanguage(language, id),
  })

  return {
    query,
  }
}