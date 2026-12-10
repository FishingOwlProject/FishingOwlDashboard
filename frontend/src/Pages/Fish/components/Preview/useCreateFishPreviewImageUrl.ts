import { useEffect, useState } from "react"
import type { Fish } from "../../../../api/fish/fishSchema"
import { getApiUrl } from "../../../../api/getApiUrl"

export const useCreateFishPreviewImageUrl = (fish: Fish): string | undefined => {
   const [ previewUrl, setPeviewUrl ] = useState<string>()
  
    useEffect(() => {
      if(!fish.image_file) {
        setPeviewUrl(
          fish.image ? `${getApiUrl()}${fish.image}` : undefined
        )
  
        return
      }
  
      const url = URL.createObjectURL(fish.image_file)
      setPeviewUrl(url)
  
      return () => {
        URL.revokeObjectURL(url)
      }
  
    }, [fish.image, fish.image_file])

    return previewUrl
 }
 