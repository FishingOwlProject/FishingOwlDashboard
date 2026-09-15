import { Box } from "@mui/material"

interface FormRowProps {
  children?: React.ReactNode
}

export default function FormRow({
  children,
}: FormRowProps) {
  return (   
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        
        rowGap: {
          sm: 5,
          md: undefined
        },

        '& > *': {
          width: '100%'
        },
        
        flexDirection: {
          sm: 'column',
          md: 'row'
        }
      }}
    >
      { children }
    </Box>
  )
}