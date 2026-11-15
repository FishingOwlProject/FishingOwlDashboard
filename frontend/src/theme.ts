import { createTheme } from '@mui/material/styles'
import { plPL } from '@mui/material/locale'
import { plPL as gridPlPL } from '@mui/x-data-grid/locales'
import { z } from 'zod'
import { pl } from 'zod/locales'

z.config(pl())

export const theme = createTheme(
  {
    palette: {
      mode: 'dark',
      primary: {
        main: '#90caf9',
      },
      secondary: {
        main: '#ce93d8',
      },
      background: {
        default: '#121212',
        paper: '#1e1e1e',
      },
    },
    typography: {
      fontFamily: 'Roboto, sans-serif',
      h1: {
        fontSize: '2rem',
        fontWeight: 600,
        lineHeight: 1.3,
      },
    },
    
  },
  plPL,
  gridPlPL,
)