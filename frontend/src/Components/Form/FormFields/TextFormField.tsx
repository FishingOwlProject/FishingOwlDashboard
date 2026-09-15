import { Typography } from '@mui/material'
import { useFieldContext } from '../form-context'
import FormField from './FormField'

interface TextFormFieldProps {
  label: string
  id?: string
  required?: boolean
  multiline?: boolean
  maxRows?: number
}

export default function TextFormField({
  label,
  id,
  required,
  multiline,
  maxRows,
}: TextFormFieldProps) {
  const field = useFieldContext<string>()

  const errors = field.state.meta.errors

  return (
    <div>
      <FormField
        value={field.state.value}
        required={required}
        id={id ?? field.name}
        label={label}
        type='text'
        multiline={multiline}
        maxRows={maxRows}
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
          variant='body1'
          color='error'
        >
          {errors[0]?.message}
        </Typography>
      )}
    </div>
  )
}
