import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from '@mui/material'

import RestartAltIcon from '@mui/icons-material/RestartAlt'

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

export default function FiltersPanel({
  filters = [],
  onClear,
  resultCount,
}: FiltersPanelProps) {
  const hasActiveFilters = filters.some(
    (filter) =>
      filter.value !== (filter.defaultValue ?? ''),
  )

  return (
    <Box
      sx={{
        p: { xs: 1.5, sm: 2 },
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        backgroundColor: 'background.paper',
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          flexWrap: 'wrap',
        }}
      >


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
          <FormControl key={filter.key} fullWidth size="small">
            <InputLabel>{filter.label}</InputLabel>

            <Select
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

    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        flexWrap: 'wrap',
      }}
    >
      {resultCount !== undefined && (
        <Typography
          variant="caption"
          sx={{
            fontSize: '1rem',
            color: 'text.disabled',
          }}
        >
          Liczba wyników: {resultCount}
        </Typography>
      )}

      <Button
        variant="text"
        color="inherit"
        size="small"
        startIcon={<RestartAltIcon />}
        disabled={!hasActiveFilters}
        onClick={onClear}
        sx={{
          textTransform: 'none',
          color: hasActiveFilters ? 'primary.light' : 'text.disabled',
        }}
      >
        Wyczyść filtry
      </Button>
    </Box>
     
    </Box>
  )
}