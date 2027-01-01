import { useQuery } from '@tanstack/react-query'
import { Language } from '../../../hooks/useLanguage'
import { fetchWaterEtiquette } from '../../../api/waterEtiquette/fetchWaterEtiquette'
import type { WaterEtiquette } from '../../../api/waterEtiquette/waterEtiquetteSchema'

export const useFetchWaterEtiquette = () => {
  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery<WaterEtiquette[]>({
    queryKey: ['waterEtiquette', Language.ALL],
    queryFn: () => fetchWaterEtiquette(Language.ALL),
  })

  return {
    data,
    isLoading,
    isError,
    error,
  }
}