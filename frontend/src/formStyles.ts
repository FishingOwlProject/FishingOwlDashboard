import type { SxProps, Theme } from '@mui/material'

export const formSectionSx: SxProps<Theme> = {
  p: { xs: 2, sm: 2.5, lg: 3 },
  border: '1px solid',
  borderColor: '#111827',
  borderRadius: 3,
  bgcolor: '#111827',
  boxShadow: '0 3px 12px rgba(0,0,0,0.15)',
  minWidth: 0,
}


export const formSectionHeaderSx: SxProps<Theme> = {
  mb: 2.5,
}


export const formTitleSx: SxProps<Theme> = {
  fontWeight: 800,
  letterSpacing: '-0.8px',
  mb: 0.75,
}


export const formDescriptionSx: SxProps<Theme> = {
  color: 'text.secondary',
}

export const formFieldsSx: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
}

export const formInputSx: SxProps<Theme> = {
  '& .MuiOutlinedInput-root': {
    borderRadius: 2,
    bgcolor: '#1F2937',
    minHeight: 56,

    '& fieldset': {
      borderColor: '#374151',
    },

    '&:hover fieldset': {
      borderColor: '#64748B',
    },

    '&.Mui-focused fieldset': {
      borderColor: '#5D87FF',
    },
  },

  '& .MuiInputLabel-root': {
    color: '#9CA3AF',
  },

  '& .MuiInputLabel-root.Mui-focused': {
    color: '#5D87FF',
  },

  '& .MuiInputBase-input': {
    color: '#F9FAFB',
    padding: '16px 18px',
  },

  '& .MuiFormHelperText-root': {
    color: '#9CA3AF',
  },
}

