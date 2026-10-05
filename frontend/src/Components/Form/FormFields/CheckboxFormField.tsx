import {
  Checkbox,
  FormControlLabel,
  FormGroup,
} from '@mui/material'
import { useFieldContext } from '../form-context'


interface CheckboxFormFieldProps {
  label: string
}

export default function CheckboxFormField({
  label,
}: CheckboxFormFieldProps) {
  const field = useFieldContext<boolean>()

  return (
    <FormGroup>
      <FormControlLabel
        control={
          <Checkbox
            checked={field.state.value ?? false}
            onChange={() => {
              field.handleChange((prev) => !prev)
            }}
          />
        }
        label={label}
      />
    </FormGroup>
  )
}
