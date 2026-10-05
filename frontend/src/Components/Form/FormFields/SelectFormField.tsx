import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  type SelectChangeEvent,
} from "@mui/material"
import { useFieldContext } from "../form-context"

type SelectOption<T> = {
  value: T
  label: string
}

type SelectFormFieldProps<T> = {
  label: string
  required?: boolean
  fullWidth?: boolean
  data: SelectOption<T>[]
}

export default function SelectFormField<T>({
  label,
  required,
  fullWidth,
  data,
}: SelectFormFieldProps<T>) {
  const field = useFieldContext<T>()

  const handleChange = (event: SelectChangeEvent<string>) => {
    const selectedValue = event.target.value

    const selectedItem = data.find(
      (item) => String(item.value) === selectedValue
    )

    if (selectedItem !== undefined) {
      field.handleChange(selectedItem.value)
    }
  }

  const errors = field.state.meta.errors

  return (
    <FormControl
      fullWidth={fullWidth}
      required={required}
      error={errors.length > 0}
    >
      <InputLabel>{label}</InputLabel>

      <Select
        value={String(field.state.value ?? "")}
        label={label}
        onChange={handleChange}
        onBlur={() => field.handleBlur()}
      >
        {data.map((item) => (
          <MenuItem
            key={String(item.value)}
            value={String(item.value)}
          >
            {item.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}
