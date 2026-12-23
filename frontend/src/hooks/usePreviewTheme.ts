import { useState } from "react"
import { darkColors, lightColors, type PreviewAppColors, type ThemeMode } from "../types/PreviewAppColors"

export const usePrevieTheme = () => {
   const [ themeMode, setThemeMode ] = useState<ThemeMode>('light')
  
    const colors: PreviewAppColors =
      themeMode === 'light' ? lightColors : darkColors
    
    const toggleTheme = () => {
      setThemeMode((previous) =>
        previous === 'light' ? 'dark' : 'light',
      )
    }

    return {
      colors,
      themeMode,
      toggleTheme
    }
}