import { useState } from "react"

export type PreviewLanguage = 'pl' | 'en'

export const usePreviewLanguage = () => {
  const [ previewLanguage, setPreviewLanguage ] = useState<PreviewLanguage>('pl')

  const togglePreviewLanguage = () => {
    if(previewLanguage === 'pl') {
      setPreviewLanguage('en') 
      return
    }

    setPreviewLanguage('en')
  }
  
  return {
    previewLanguage,
    setPreviewLanguage,
    togglePreviewLanguage
  }
}