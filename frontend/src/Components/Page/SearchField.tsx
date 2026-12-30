import { InputAdornment, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

type SearchFieldProps = {
  value: string
  placeholder: string
  onChange: (value: string) => void
}

export default function SearchField({ value, placeholder, onChange }: SearchFieldProps) {
  return (
    <TextField
      fullWidth
      value={value}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
      sx={{
        '& .MuiOutlinedInput-root': {
          fontSize: '1.05rem',
          borderRadius: 1.5,
          '&:hover fieldset, &.Mui-focused fieldset': { borderColor: 'primary.main' },
        },
      }}
      slotProps={{
        htmlInput: { 'aria-label': placeholder },
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: 'text.secondary' }} />
            </InputAdornment>
          ),
        },
      }}
    />
  )
}
