import { useQuery } from '@tanstack/react-query'

import { fishingMethodApi } from '../../../api/fishingMethod/fishingMethodApi'
import { fishingTechniqueApi } from '../../../api/fishingTechnique/fishingTechniqueApi'

export const fishingMethodsQueryKey = ['fishingMethods'] as const
export const fishingTechniquesQueryKey = ['fishingTechniques'] as const

export const useFetchFishingMethods = () => {
  return useQuery({
    queryKey: fishingMethodsQueryKey,
    queryFn: () => fishingMethodApi.fetchAll(),
  })
}

export const useFetchFishingTechniques = () => {
  return useQuery({
    queryKey: fishingTechniquesQueryKey,
    queryFn: () => fishingTechniqueApi.fetchAll(),
  })
}