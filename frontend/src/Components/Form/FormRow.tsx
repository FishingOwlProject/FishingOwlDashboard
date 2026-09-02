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
      }}
    >
      { children }
    </Box>
  )
}