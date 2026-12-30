import { Box, Button, FormControl, InputLabel, MenuItem, Select, Typography } from '@mui/material'
import RestartAltIcon from '@mui/icons-material/RestartAlt'
import TuneIcon from '@mui/icons-material/Tune'
import { useId } from 'react'
import { colors } from '../Page/colors'

export type FilterOption = {
  label: string
  value: string
}

export type FilterSelect = {
  key: string
  label: string
  value: string
  defaultValue?: string
  options: FilterOption[]
  onChange: (value: string) => void
}

type FiltersPanelProps = {
  filters?: FilterSelect[]
  onClear: () => void
  resultCount?: number
}

const isActive = (filter: FilterSelect) => filter.value !== (filter.defaultValue ?? '')

export default function FiltersPanel({ filters = [], onClear, resultCount }: FiltersPanelProps) {
  const id = useId()
  const activeCount = filters.filter(isActive).length

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 2.5 },
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        backgroundColor: colors.surface,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <TuneIcon sx={{ color: 'primary.main' }} />
        <Typography sx={{ fontWeight: 700 }}>
          Filtry{activeCount > 0 && ` (${activeCount})`}
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            sm: 'repeat(2, minmax(0, 1fr))',
            lg: `repeat(${filters.length || 1}, minmax(140px, 1fr))`,
          },
          gap: 2,
        }}
      >
        {filters.map((filter) => (
          <FormControl
            key={filter.key}
            fullWidth
            size="small"
            sx={
              isActive(filter)
                ? {
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: 'primary.main' },
                    '& .MuiInputLabel-root': { color: 'primary.main' },
                  }
                : undefined
            }
          >
            <InputLabel id={`${id}-${filter.key}`}>{filter.label}</InputLabel>

            <Select
              labelId={`${id}-${filter.key}`}
              value={filter.value}
              label={filter.label}
              onChange={(event) => filter.onChange(event.target.value)}
            >
              {filter.options.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        ))}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
        {resultCount !== undefined && (
          <Typography variant="body2" color="text.secondary">
            Liczba wyników: {resultCount}
          </Typography>
        )}

        <Button
          variant="text"
          size="small"
          startIcon={<RestartAltIcon />}
          disabled={activeCount === 0}
          onClick={onClear}
          sx={{ ml: 'auto', textTransform: 'none', color: 'primary.light' }}
        >
          Wyczyść filtry
        </Button>
      </Box>
    </Box>
  )
}
