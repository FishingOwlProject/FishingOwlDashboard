import { TextField } from "@mui/material";

interface FormTextFieldProps {
  id: string
  label: string
}

export default function FormTextField({
  id,
  label
}: FormTextFieldProps) {
  return (
       <TextField
        id={id}
        label={label}
        variant='filled'
        sx={{
          width: '100%'
        }}
      />
  )
}