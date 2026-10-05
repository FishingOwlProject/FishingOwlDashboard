import { useState, useEffect } from 'react'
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

  const [ inputValue, setInputValue ] = useState<string>(() => {
    const val = field.state.value
    return val !== undefined && val !== null ? val.toString() : ''
  })

  useEffect(() => {
    const value = field.state.value

    setInputValue(
      value !== undefined && value !== null
        ? String(value)
        : ''
    )
  }, [field.state.value])


  const handleChange = (value: string) => {
    setInputValue(value)

    const trimmedValue = value.trim()

    const isMinusAtStart = trimmedValue.startsWith('-')
    const minusCount = (trimmedValue.match(/-/g) || []).length
    const dotCount = (trimmedValue.match(/\./g) || []).length

    const isValidFormat =
      (minusCount <= 1 && (isMinusAtStart || minusCount === 0)) &&
      (dotCount <= 1)

    const number = parseFloat(trimmedValue)
    const isNumber = !isNaN(number)

    if (
      isValidFormat &&
      (isNumber || trimmedValue === '.' || trimmedValue === '-' || trimmedValue === '-.' || trimmedValue === '')
    ) {
      if (isNumber) {
        field.handleChange(number)
      }
    }
  }

  return (
    <div>
      <FormField
        value={inputValue}
        id={id ?? field.name}
        label={label}
        type='number'
        error={errors.length > 0}
        onChange={(e) => handleChange(e.target.value)}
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