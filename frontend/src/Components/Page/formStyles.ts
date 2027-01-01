import { colors } from './colors'

export const cardSx = {
  border: '1px solid',
  borderColor: 'divider',
  borderRadius: 2,
  minWidth: 0,
} as const

/** Applied on a section, so every input inside gets it, including custom form fields. */
export const inputsSx = {
  '& .MuiOutlinedInput-root': { borderRadius: 1.5 },
  '& .MuiOutlinedInput-root:not(.Mui-error):not(.Mui-disabled):hover fieldset, & .MuiOutlinedInput-root.Mui-focused:not(.Mui-error) fieldset':
    { borderColor: 'primary.main' },
} as const

export const secondaryButtonSx = {
  borderRadius: 2,
  px: 3,
  py: 1,
  fontWeight: 600,
  textTransform: 'none',
} as const

export const dashedButtonSx = {
  ...secondaryButtonSx,
  borderStyle: 'dashed',
  borderColor: 'divider',
  color: 'text.secondary',
  '&:hover': {
    borderStyle: 'dashed',
    borderColor: 'primary.main',
    color: 'primary.main',
    backgroundColor: 'rgba(93, 135, 255, 0.08)',
  },
} as const

export const deleteButtonSx = {
  color: 'error.main',
} as const

export const itemHoverSx = {
  transition: 'border-color 0.2s ease',
  '&:hover': { borderColor: colors.accentBorder },
} as const
