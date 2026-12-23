import type { FormEvent, ReactNode } from 'react'

import { Box } from '@mui/material'

type BackgroundlessFormBaseProps = {
  children: ReactNode
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  loading?: boolean
}

export default function BackgroundlessFormBase({
  children,
  onSubmit,
  loading = false,
}: BackgroundlessFormBaseProps) {
  return (
    <Box
      component="form"
      onSubmit={onSubmit}
      sx={{
        width: '100%',
        backgroundColor: 'transparent',
        boxShadow: 'none',
        border: 'none',
        p: 0,
        m: 0,

        '& .MuiFormControl-root': {
          backgroundColor: 'transparent',
        },

        '& .MuiOutlinedInput-root': {
          backgroundColor: 'transparent',
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          opacity: loading ? 0.7 : 1,
          transition: 'opacity 0.2s ease',
        }}
      >
        {children}
      </Box>
    </Box>
  )
}