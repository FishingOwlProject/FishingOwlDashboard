
import { useMutation } from '@tanstack/react-query'

import {
  toggleProtectedCatchSectionPublicationStatus,
} from '../../../api/protectedCatch/toggleProtectedCatchesSectionPublicationStatus'

export function useToggleProtectedCatchesPublicationStatus() {
  const togglePublicationStatusMutation = useMutation({
    mutationFn: toggleProtectedCatchSectionPublicationStatus,
  })

  return {
    togglePublicationStatusMutation,
  }
}
