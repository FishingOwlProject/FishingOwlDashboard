import { TextField, type TextFieldProps } from '@mui/material'

import { formInputSx } from '../../../formStyles'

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
      {...props}
      id={id}
      label={label}
      variant="outlined"
      sx={[
        formInputSx,
        {
          width: '100%',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    />
  )
}