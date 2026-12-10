import { useState } from "react"
import type { Language } from "../../../hooks/useLanguage"

export type SelectedFish = {
  id: number
  name: string
  language: Language
}

export const useSelectedFish = () => {
  const [ selectedFish, setSelectedFish ] = useState<SelectedFish | null>(null)

  return {
    selectedFish,
    setSelectedFish
  }
}