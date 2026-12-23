import { useMutation } from '@tanstack/react-query'

import {
  updateProtectedCatchSection,
  type UpdateProtectedCatchSectionArguments,
} from '../../../api/protectedCatch/updateProtectedCatchSection'

export const useUpdateProtectedCatchSection = () => {
  const updateProtectedCatchSectionMutation = useMutation({
    mutationFn: (args: UpdateProtectedCatchSectionArguments) =>
      updateProtectedCatchSection(args),
  })

  return {
    updateProtectedCatchSectionMutation,
  }
}