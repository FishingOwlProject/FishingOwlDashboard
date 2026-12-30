import { useQuery } from '@tanstack/react-query'
import { fetchFishCount } from '../api/fish/fetchFishCount'

export const useFetchFishCount = () => {
  return useQuery({
    queryKey: ['fish-count'],
    queryFn: fetchFishCount,
  })
}