
import { useQuery } from '@tanstack/react-query'
import { educationMaterialsQueryKey, fetchEducationMaterials, type EducationMaterial } from '../api/material/fetchEducationMaterials'


export const useFetchEducationMaterials = () => {
  return useQuery<EducationMaterial[]>({
    queryKey: educationMaterialsQueryKey,
    queryFn: fetchEducationMaterials,
  })
}
