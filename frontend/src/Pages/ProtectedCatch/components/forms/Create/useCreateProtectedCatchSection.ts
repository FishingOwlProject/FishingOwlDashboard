import { useMutation } from '@tanstack/react-query'
import type { ProtectedCatchCreate } from '../../../../../api/protectedCatch/protectedCatchCreateSchema'
import { createProtectedCatchSection } from '../../../../../api/protectedCatch/createProtectedCatchSection'

export const useCreateProtectedCatchSection = () => {
  const createProtectedCatchSectionMutation = useMutation({
    mutationFn: (data: ProtectedCatchCreate) =>
      createProtectedCatchSection(data),
  })

  return {
    createProtectedCatchSectionMutation,
  }
}