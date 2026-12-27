import { Typography } from '@mui/material'
import { useFieldContext } from '../form-context'
import FormField from './FormField'

type TextFormFieldProps = {
  label: string
  id?: string
  required?: boolean
  multiline?: boolean
  minRows?: number
  maxRows?: number
  type?: 'text' | 'password'
}

export default function TextFormField({
  label,
  id,
  required,
  multiline,
  minRows,
  maxRows,
  type = 'text',
}: TextFormFieldProps) {
  const field = useFieldContext<string>()

  const errors = field.state.meta.errors

  return (
    <div>
      <FormField
        value={field.state.value ?? ''}
        required={required}
        id={id ?? field.name}
        label={label}
        type={type}
        multiline={multiline}
        maxRows={maxRows}
        minRows={minRows}
        error={errors.length > 0}
        onChange={(e) => {
          field.handleChange(e.target.value)
        }}
        onBlur={() => {
          field.handleBlur()
        }}
      />

      {errors.length > 0 && (
        <Typography
          variant="body1"
          color="error"
        >
          {errors[0]?.message}
        </Typography>
      )}
    </div>
  )
}
