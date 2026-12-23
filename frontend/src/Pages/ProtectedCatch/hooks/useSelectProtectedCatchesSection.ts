import { useState } from "react"
import type { Language } from "../../../hooks/useLanguage"

export type SelectedProtectedCatchesSection = {
  id: number
  language: Language
}

export const useSelectProtectedCatchesSection = () => {
  const [ selectedProtectedCatchesSection, setSelectedProtectedCatchesSection ] = useState<SelectedProtectedCatchesSection | null>(null)

  return {
    selectedProtectedCatchesSection,
    setSelectedProtectedCatchesSection
  }
}