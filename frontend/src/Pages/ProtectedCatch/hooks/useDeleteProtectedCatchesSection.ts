import { mutationOptions, useMutation } from '@tanstack/react-query'
import {
  deleteProtectedCatchesSection,
  type DeleteProtectedCatchSectionArguments,
} from '../../../api/protectedCatch/deleteProtectedCatchesSection'

const deleteProtectedCatchesSectionMutationOptions = mutationOptions({
  mutationFn: ({ id, language }: DeleteProtectedCatchSectionArguments) =>
    deleteProtectedCatchesSection({ id, language }),
})

export const useDeleteProtectedCatchesSection = () => {
  const deleteProtectedCatchesSectionMutation = useMutation(
    deleteProtectedCatchesSectionMutationOptions
  )

  return {
    deleteProtectedCatchesSectionMutation,
  }
}