import { Typography } from '@mui/material'
import { useFieldContext } from '../form-context'
import FormField from './FormField'

interface NumberFormFieldProps {
  label: string
  id?: string
}

export default function NumberFormField({
  label,
  id,
}: NumberFormFieldProps) {
  const field = useFieldContext<number>()

  const errors = field.state.meta.errors

  const handleChange = (value: string) => {
    const number = Number(value)

    const isMinus =
      value.endsWith('-') ||
      value.substring(1) === '-'

    const isANumber = !isNaN(number)

    if (!isANumber && !isMinus) {
      return
    }

    field.handleChange((prev) => {
      if (isANumber && !isMinus) {
        return number
      }

      if (isMinus && prev <= 0) {
        return -1
      }

      if (!isMinus && prev <= 0) {
        return prev * -1
      }

      return prev
    })
  }

  return (
    <div>
      <FormField
        value={field.state.value}
        id={id ?? field.name}
        label={label}
        type='text'
        error={errors.length > 0}
        onChange={(e) => {
          handleChange(e.target.value)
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
