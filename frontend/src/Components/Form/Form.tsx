import { Box, Button, Paper, Typography } from "@mui/material";

interface FormProps {
  children?: React.ReactNode,
  handleSubmit: () => void
}

export default function Form({
  children,
  handleSubmit
}: FormProps) {
  return (
    <Paper
      elevation={1}
      sx={{
        px: 2,
        py: 3,
      }}
    >
      <Box
        component='form'
        sx={{
          display: 'flex',
          flexDirection: 'column',
          rowGap: 4
        }}
      >
        { children }
        
        <Button 
          type='submit' 
          variant='contained' 
          size='large' 
          onClick={(event) => {
            event.preventDefault()
            handleSubmit()
          }}
        >
          <Typography variant='body1'>
            Submit
          </Typography>
        </Button>
      </Box>
    </Paper>
  )
}