
import { createTheme } from '@mui/material/styles'
import { plPL } from '@mui/material/locale'
import { plPL as gridPlPL } from '@mui/x-data-grid/locales'
import { z } from 'zod'
import { pl } from 'zod/locales'
import type {} from '@mui/x-data-grid/themeAugmentation'

z.config(pl())

export const theme = createTheme(
  {
    palette: {
      mode: 'dark',

      primary: {
        main: '#5D87FF',
        light: '#7C9FFF',
        dark: '#4570E8',
        contrastText: '#ffffff',
      },

      secondary: {
        main: '#49BEFF',
        light: '#6CCAFF',
        dark: '#269FD9',
      },

      background: {
        default: '#111827',
        paper: '#1F2937',
      },

      text: {
        primary: '#E5E7EB',
        secondary: '#9CA3AF',
      },

      divider: '#374151',

      success: {
        main: '#13DEB9',
      },

      warning: {
        main: '#FFAE1F',
      },

      error: {
        main: '#FA896B',
      },
    },

    typography: {
      fontFamily: 'Roboto, sans-serif',

      h1: {
        fontSize: '2rem',
        fontWeight: 600,
        lineHeight: 1.3,
      },

      h2: {
        fontSize: '1.6rem',
        fontWeight: 600,
      },

      h3: {
        fontSize: '1.3rem',
        fontWeight: 600,
      },

      button: {
        textTransform: 'none',
        fontWeight: 500,
      },
    },

    shape: {
      borderRadius: 10,
    },

    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: '1px solid #374151',
            boxShadow: 'none',
          },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            border: '1px solid #374151',
            backgroundImage: 'none',
          },
        },
      },

      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            padding: '8px 18px',
          },
        },
      },

      MuiTextField: {
        defaultProps: {
          size: 'small',
        },
      },

      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: '#4B5563',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#6B7280',
            },
          },
        },
      },

      MuiDataGrid: {
        styleOverrides: {
          root: {
            border: 0,
            backgroundColor: '#1F2937',
          },
          columnHeaders: {
            backgroundColor: '#273449',
            borderBottom: '1px solid #374151',
          },
          columnHeaderTitle: {
            fontWeight: 600,
          },
          cell: {
            borderColor: '#374151',
          },
          footerContainer: {
            borderTop: '1px solid #374151',
          },
        },
      },
    },
  },
  plPL,
  gridPlPL,
)
