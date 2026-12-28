import { useQuery } from "@tanstack/react-query"
import { Language, useLanguage } from "./useLanguage"
import type { FishResponse } from "../api/fish/fishSchema"
import { fetchFish } from "../api/fish/fetchFish"
 
export const useFetchFish = (getLanguageSpecific: boolean) => {
  const selectedLanguage = useLanguage()
  const language = getLanguageSpecific ? selectedLanguage : Language.ALL
 
  const query = useQuery<FishResponse[]>({
    queryKey: ['fish', language],
    queryFn: async () => await fetchFish(language),
  })
 
  return query
}
 