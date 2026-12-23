import { useMutation } from '@tanstack/react-query'

import {
  reorderProtectedCatchesSection,
  type ReorderProtectedCatchSectionArguments,
} from '../../../api/protectedCatch/reorderProtectedCatchesSection'

export function useReorderProtectedCatchesSection() {
  const reorderProtectedCatchesSectionMutation = useMutation({
    mutationFn: (
      args: ReorderProtectedCatchSectionArguments
    ) => reorderProtectedCatchesSection(args),
  })

  return {
    reorderProtectedCatchesSectionMutation,
  }
}