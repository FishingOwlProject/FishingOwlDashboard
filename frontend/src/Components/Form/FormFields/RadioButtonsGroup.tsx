import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormControl from '@mui/material/FormControl'
import FormLabel from '@mui/material/FormLabel'
import { useId } from 'react'
import { useFieldContext } from '../form-context'

type RadioButtonsGroupProps = {
  defaultValue: string 
}

type RadioButtonProps = {
  value: string
  label: string
}

export default function RadioButtonsGroup({
  defaultValue
}: RadioButtonsGroupProps) {
  const id = useId()
  
  return (
    <FormControl>
      <FormLabel id={`${id}-label`}>Gender</FormLabel>
      <RadioGroup
        aria-labelledby={`${id}-label`}
        defaultValue={defaultValue}
        name='radio-buttons-group'
      />
    </FormControl>
  )
}

const RadioButton = ({
  value,
  label
}: RadioButtonProps) => {
  const field = useFieldContext<string>()
  
  return (
    <FormControlLabel 
      value={value} 
      label={label} 
      control={
        <Radio 
          onChange={(e) => field.handleChange(e.target.value)}
        />
      } 
    />
  )
}

RadioButtonsGroup.radioButton = RadioButton