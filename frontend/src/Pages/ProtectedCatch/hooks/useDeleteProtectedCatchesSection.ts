import { mutationOptions, useMutation } from '@tanstack/react-query'
import {
  deleteProtectedCatchSection,
  type DeleteProtectedCatchSectionArguments,
} from '../../../api/protectedCatch/deleteProtectedCatchSection'

const deleteProtectedCatchesSectionMutationOptions = mutationOptions({
  mutationFn: ({ id, language }: DeleteProtectedCatchSectionArguments) =>
    deleteProtectedCatchSection({ id, language }),
})

export const useDeleteProtectedCatchesSection = () => {
  const deleteProtectedCatchesSectionMutation = useMutation(
    deleteProtectedCatchesSectionMutationOptions
  )

  return {
    deleteProtectedCatchesSectionMutation,
  }
}