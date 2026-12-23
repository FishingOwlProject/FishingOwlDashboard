
import type { PreviewAppColors } from '../../../../../../types/PreviewAppColors'

export type ThemeMode = 'light' | 'dark'

export const getPreviewTheme = (
  mode: ThemeMode,
  colors: PreviewAppColors,
) => {
  const isDark = mode === 'dark'

  return {
    background: isDark ? '#121212' : '#FFFFFF',
    surface: isDark ? '#1E1E1E' : '#FFFFFF',
    text: isDark ? '#F5F5F5' : colors.text.main,
    muted: isDark ? '#A0A0A0' : colors.text.muted,
    border: isDark ? '#333333' : '#E5E7EB',
    divider: isDark ? '#383838' : '#EEEEEE',
    buttonBackground: isDark ? '#292929' : '#F3F4F6',
    buttonHover: isDark ? '#383838' : '#E5E7EB',
  }
}
