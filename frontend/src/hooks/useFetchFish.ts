import { useQuery } from "@tanstack/react-query"
import { Language, useLanguage } from "./useLanguage"
import type { Fish } from "../api/fish/fishSchema"
import { fetchFish } from "../api/fish/fetchFish"

export const useFetchFish = (getLanguageSpecific: boolean) => {
  const language  = getLanguageSpecific 
    ? useLanguage()
    : Language.ALL
  
  const query = useQuery<Fish[]>({
    queryKey: ['fish'],
    queryFn: async () => await fetchFish(language),
  })

  return query
}