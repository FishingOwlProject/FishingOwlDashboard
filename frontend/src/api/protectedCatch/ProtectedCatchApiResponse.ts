import type { Language } from "../../hooks/useLanguage"

export type ProtectedCatchApiResponse = {
  id: number
  sectionTitle: string
  sectionContent: string
  language: Language
  isPublished: boolean
  orderNumber: number
}