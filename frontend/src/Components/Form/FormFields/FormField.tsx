import { TextField, type TextFieldProps } from '@mui/material'

type FormFieldProps = TextFieldProps & {
  id: string
  label: string
}

export default function FormField({
  id,
  label,
  sx,
  ...props
}: FormFieldProps) {
  return (
    <TextField
      id={id}
      label={label}
      {...props}
      variant='filled'
      sx={[
        {
          width: '100%',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    />
  )
}
