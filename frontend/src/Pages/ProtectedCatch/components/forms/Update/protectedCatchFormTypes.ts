import type { ProtectedCatchApiResponse } from "../../../../../api/protectedCatch/ProtectedCatchApiResponse.ts"
import type { ProtectedCatchUpdate } from "../../../../../api/protectedCatch/protectedCatchUpdateSchema.ts.ts"

export const defaultProtectedCatchValues: ProtectedCatchUpdate = {
  sectionTitle: '',
  sectionContent: '',
  orderNumber: 0,
  isPublished: false,
}

export const getProtectedCatchFormValues = (
  section: ProtectedCatchApiResponse
): ProtectedCatchUpdate => ({
  sectionTitle: section.sectionTitle,
  sectionContent: section.sectionContent,
  orderNumber: section.orderNumber,
  isPublished: section.isPublished,
})