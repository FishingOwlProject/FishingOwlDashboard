import { ToggleButton, ToggleButtonGroup } from '@mui/material'
import { colors } from './colors'

type SegmentedTabsProps<T extends string> = {
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
}

export default function SegmentedTabs<T extends string>({
  value,
  options,
  onChange,
}: SegmentedTabsProps<T>) {
  return (
    <ToggleButtonGroup
      exclusive
      value={value}
      // MUI sends null when the active button is clicked again.
      onChange={(_, next: T | null) => next && onChange(next)}
      sx={{
        width: 'fit-content',
        maxWidth: '100%',
        borderRadius: 2,
        overflow: 'hidden',
        backgroundColor: colors.surface,
        mb: 2,
        '& .MuiToggleButton-root': {
          px: 3,
          py: 1.25,
          border: 0,
          borderRadius: 0,
          color: colors.muted,
          fontSize: '1rem',
          fontWeight: 600,
          textTransform: 'none',
          '&:hover': { backgroundColor: colors.tabHover },
          '&.Mui-selected, &.Mui-selected:hover': {
            backgroundColor: colors.accent,
            color: '#FFFFFF',
          },
        },
      }}
    >
      {options.map((option) => (
        <ToggleButton key={option.value} value={option.value}>
          {option.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  )
}
