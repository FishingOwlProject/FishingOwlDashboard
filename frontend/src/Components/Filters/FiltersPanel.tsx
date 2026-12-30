import {
  Box,
  Button,
  Chip,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from '@mui/material'

import RestartAltIcon from '@mui/icons-material/RestartAlt'
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined'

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

  const activeFiltersCount = filters.filter(
    (filter) =>
      filter.value !== (filter.defaultValue ?? ''),
  ).length

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 2.5 },
        border: '1px solid',
        borderColor: 'rgba(93, 135, 255, 0.25)',
        borderRadius: 2,
        backgroundColor: 'rgba(93, 135, 255, 0.045)',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          flexWrap: 'wrap',
        }}
      >
        <FilterAltOutlinedIcon
          sx={{
            color: 'primary.light',
            fontSize: 22,
          }}
        />

        <Typography
          sx={{
            fontWeight: 700,
            fontSize: '1rem',
            color: 'text.primary',
          }}
        >
          Filtry i sortowanie
        </Typography>

        {activeFiltersCount > 0 && (
          <Chip
            size="small"
            label={`Aktywne: ${activeFiltersCount}`}
            color="primary"
            variant="outlined"
            sx={{
              fontWeight: 600,
              height: 24,
            }}
          />
        )}
      </Box>

      {/* Filter controls */}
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
        {filters.map((filter) => {
          const isActive =
            filter.value !== (filter.defaultValue ?? '')

          return (
            <FormControl
              key={filter.key}
              fullWidth
              size="small"
            >
              <InputLabel>{filter.label}</InputLabel>

              <Select
                value={filter.value}
                label={filter.label}
                onChange={(event) =>
                  filter.onChange(event.target.value)
                }
                sx={{
                  borderRadius: 1.5,
                  backgroundColor: isActive
                    ? 'rgba(93, 135, 255, 0.10)'
                    : 'background.paper',
                  transition: 'background-color 0.2s ease',

                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: isActive
                      ? 'primary.light'
                      : 'divider',
                  },

                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'primary.main',
                  },

                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'primary.main',
                    borderWidth: 1.5,
                  },
                }}
              >
                {filter.options.map((option) => (
                  <MenuItem
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )
        })}
      </Box>

      {/* Footer separator */}
      <Divider
        sx={{
          borderColor: 'divider',
          opacity: 0.7,
        }}
      />

      {/* Footer */}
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
            variant="body2"
            sx={{
              color: 'text.secondary',
              fontWeight: 500,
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
            fontWeight: 600,
            color: hasActiveFilters
              ? 'primary.light'
              : 'text.disabled',
            '&:hover': {
              backgroundColor: 'rgba(93, 135, 255, 0.08)',
            },
          }}
        >
          Wyczyść filtry
        </Button>
      </Box>
    </Box>
  )
}