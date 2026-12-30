export const primaryActionSx = {
  borderRadius: 2,
  px: 3,
  py: 1.25,
  fontSize: '1.25rem',
  fontWeight: 600,
  textTransform: 'none',
  whiteSpace: 'nowrap',
  boxShadow: '0 3px 10px rgba(93, 135, 255, 0.18)',
  transition: 'all 0.2s ease',
  '&:hover': {
    boxShadow: '0 5px 16px rgba(93, 135, 255, 0.3)',
    transform: 'translateY(-1px)',
  },
  '&:active': { transform: 'translateY(0)' },
} as const
