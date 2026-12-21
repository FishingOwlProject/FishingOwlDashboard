import { useQuery } from '@tanstack/react-query'

import { fishingMethodApi } from '../../../Api/fishingMethod/fishingMethodApi'
import { fishingTechniqueApi } from '../../../Api/fishingTechnique/fishingTechniqueApi'
import { fishingRigApi } from '../../../Api/fishingRig/fishingRigApi'

export const fishingMethodsQueryKey = ['fishingMethods'] as const
export const fishingTechniquesQueryKey = ['fishingTechniques'] as const
export const fishingRigsQueryKey = ['fishingRigs'] as const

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

export const useFetchFishingRigs = () => {
  return useQuery({
    queryKey: fishingRigsQueryKey,
    queryFn: () => fishingRigApi.fetchAll(),
  })
}