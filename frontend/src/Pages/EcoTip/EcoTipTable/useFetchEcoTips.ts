import { useQuery } from '@tanstack/react-query'
import { Language } from '../../../hooks/useLanguage'
import { fetchEcoTips } from '../../../Api/ecoTip/fetchEcoTips'
import type { EcoTip } from '../../../Api/ecoTip/ecoTipSchema'

export const useFetchEcoTips = () => {
  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery<EcoTip[]>({
    queryKey: ['ecoTips', Language.ALL],
    queryFn: () => fetchEcoTips(Language.ALL),
  })

  return {
    data,
    isLoading,
    isError,
    error,
  }
}