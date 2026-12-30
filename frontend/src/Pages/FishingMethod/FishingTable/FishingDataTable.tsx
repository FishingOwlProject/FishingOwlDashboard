
import { useMemo, useState } from 'react'

import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  IconButton,
  Pagination,
  Paper,
  TextField,
  Tooltip,
  Typography,
  InputAdornment,
  MenuItem,
} from '@mui/material'

import AddIcon from '@mui/icons-material/Add'
import SearchIcon from '@mui/icons-material/Search'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'

import CustomAlert from '../../../Components/Alerts/CustomAlert'


import FishingTogglePublicationStatusModal from '../FishingTogglePublicationStatusModal/FishingTogglePublicationStatusModal'
import FishingDeleteModal from '../FishingDeleteModal/FishingDeleteModal'

import {
  useFishingActions,
  type FishingEntityType,
} from './useFishingActions'

import FiltersPanel, {
  type FilterSelect,
} from '../../../Components/Filters/FiltersPanel'
import type { FishingMethod } from '../../../api/fishingMethod/fishingMethodSchema'

export type FishingTableRow = FishingMethod & {
  parentName?: string
}

type FishingDataTableProps = {
  type: FishingEntityType
  rows: FishingTableRow[]
  isLoading: boolean
  isError: boolean
  errorMessage: string
  parentColumnName?: string
  onEdit?: (id: number) => void
  onCreate?: () => void
}

const PAGE_SIZE = 5

const getCleanContent = (content: string) => {
  return (
    content
      ?.replace(/\\+r\\+n|\\+n|\r?\n/g, ' ')
      .replace(/\s+/g, ' ')
      .trim() || 'Brak opisu.'
  )
}

export default function FishingDataTable({
  type,
  rows,
  isLoading,
  isError,
  errorMessage,
  parentColumnName,
  onEdit,
  onCreate,
}: FishingDataTableProps) {
  const [deleteItem, setDeleteItem] =
    useState<FishingTableRow | null>(null)

  const [toggleItem, setToggleItem] =
    useState<FishingTableRow | null>(null)

  const [search, setSearch] = useState('')
  const [language, setLanguage] = useState('all')
  const [publication, setPublication] = useState('all')
  const [parent, setParent] = useState('all')
  const [sort, setSort] = useState('az')
  const [page, setPage] = useState(1)

  const {
    deleteMutation,
    toggleMutation,
    alert,
  } = useFishingActions(type)

  const isPending =
    deleteMutation.isPending || toggleMutation.isPending

  const handleDelete = () => {
    if (!deleteItem || isPending) {
      return
    }

    deleteMutation.mutate(deleteItem.id, {
      onSettled: () => {
        setDeleteItem(null)
      },
    })
  }

  const handleToggle = () => {
    if (!toggleItem || isPending) {
      return
    }

    toggleMutation.mutate(
      {
        id: toggleItem.id,
        language: toggleItem.language,
      },
      {
        onSettled: () => {
          setToggleItem(null)
        },
      },
    )
  }

  const parentOptions = useMemo(() => {
    const names = Array.from(
      new Set(
        rows
          .map((row) => row.parentName)
          .filter((name): name is string => Boolean(name)),
      ),
    ).sort((a, b) => a.localeCompare(b, 'pl'))

    return names
  }, [rows])

  const filteredRows = useMemo(() => {
    let result = [...rows]

    const normalizedSearch = search.trim().toLocaleLowerCase('pl')

    if (normalizedSearch) {
      result = result.filter((row) => {
        const title = row.title.toLocaleLowerCase('pl')
        const content = getCleanContent(row.content)
          .toLocaleLowerCase('pl')

        return (
          title.includes(normalizedSearch) ||
          content.includes(normalizedSearch)
        )
      })
    }

    if (language !== 'all') {
      result = result.filter(
        (row) => row.language === language,
      )
    }

    if (publication !== 'all') {
      result = result.filter((row) =>
        publication === 'published'
          ? row.isPublished
          : !row.isPublished,
      )
    }

    if (type === 'technique' && parent !== 'all') {
      result = result.filter(
        (row) => row.parentName === parent,
      )
    }

    result.sort((a, b) => {
      switch (sort) {
        case 'za':
          return b.title.localeCompare(a.title, 'pl')

        case 'newest':
          return b.id - a.id

        case 'oldest':
          return a.id - b.id

        case 'az':
        default:
          return a.title.localeCompare(b.title, 'pl')
      }
    })

    return result
  }, [
    rows,
    search,
    language,
    publication,
    parent,
    sort,
    type,
  ])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRows.length / PAGE_SIZE),
  )

  const visibleRows = filteredRows.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  )

  const resetPage = () => setPage(1)

  const clearFilters = () => {
    setSearch('')
    setLanguage('all')
    setPublication('all')
    setParent('all')
    setSort('az')
    setPage(1)
  }

  const filters: FilterSelect[] = [
    ...(type === 'technique'
      ? [
          {
            key: 'parent',
            label: 'Metoda połowu',
            value: parent,
            defaultValue: 'all',
            options: [
              { label: 'Wszystkie metody', value: 'all' },
              ...parentOptions.map((name) => ({
                label: name,
                value: name,
              })),
            ],
            onChange: (value: string) => {
              setParent(value)
              resetPage()
            },
          },
        ]
      : []),

    {
      key: 'language',
      label: 'Język',
      value: language,
      defaultValue: 'all',
      options: [
        { label: 'Wszystkie języki', value: 'all' },
        { label: 'Polski', value: 'pl' },
        { label: 'Angielski', value: 'en' },
      ],
      onChange: (value: string) => {
        setLanguage(value)
        resetPage()
      },
    },

    {
      key: 'publication',
      label: 'Status publikacji',
      value: publication,
      defaultValue: 'all',
      options: [
        { label: 'Wszystkie statusy', value: 'all' },
        { label: 'Opublikowane', value: 'published' },
        { label: 'Nieopublikowane', value: 'unpublished' },
      ],
      onChange: (value: string) => {
        setPublication(value)
        resetPage()
      },
    },

    {
      key: 'sort',
      label: 'Sortowanie',
      value: sort,
      defaultValue: 'az',
      options: [
        { label: 'Alfabetycznie A–Z', value: 'az' },
        { label: 'Alfabetycznie Z–A', value: 'za' },
        { label: 'Najnowsze (ID)', value: 'newest' },
        { label: 'Najstarsze (ID)', value: 'oldest' },
      ],
      onChange: (value: string) => {
        setSort(value)
        resetPage()
      },
    },
  ]

  if (isError) {
    return (
      <Alert severity="error">
        {errorMessage}
      </Alert>
    )
  }

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          width: '100%',
        }}
      >
        {/* WYSZUKIWARKA I DODAWANIE */}
        <Box
          sx={{
            display: 'flex',
            alignItems: { xs: 'stretch', sm: 'center' },
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 1.5,
          }}
        >
          <TextField
            sx={{
              width: { xs: '100%', sm: '35%' },
              '& .MuiOutlinedInput-root': {
                height: 48,
                borderRadius: 2,
                backgroundColor: '#1F2937',
                '& fieldset': {
                  borderColor: '#475569',
                },
                '&:hover fieldset': {
                  borderColor: 'primary.main',
                },
                '&.Mui-focused fieldset': {
                  borderColor: 'primary.main',
                },
              },
            }}
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              resetPage()
            }}
            placeholder="Szukaj po nazwie lub treści..."
            size="medium"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              },
            }}
          />

          <Button
            variant="contained"
            size="large"
            startIcon={<AddIcon />}
            onClick={onCreate}
            sx={{
              height: 48,
              px: 2.5,
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 650,
              whiteSpace: 'nowrap',
            }}
          >
            Dodaj {type === 'method' ? 'metodę' : 'podmetodę'}
          </Button>
        </Box>

        {/* FILTRY */}
        <FiltersPanel
          filters={filters}
          onClear={clearFilters}
          resultCount={filteredRows.length}
        />

        {/* LISTA */}
        <Paper
          elevation={0}
          sx={{
            width: '100%',
            overflow: 'hidden',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 2,
            backgroundColor: 'background.paper',
          }}
        >
          <Box
            sx={{
              px: { xs: 2, sm: 2.5 },
              py: 2,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: 700 }}
            >
              {type === 'method'
                ? 'Lista metod połowu'
                : 'Lista podmetod połowu'}
            </Typography>

            <Chip
              label={filteredRows.length}
              size="small"
              sx={{
                fontWeight: 700,
                bgcolor: 'rgba(93, 135, 255, 0.14)',
                color: 'primary.light',
              }}
            />
          </Box>

          <Divider />

          <Box
            sx={{
              p: { xs: 1.5, sm: 2 },
              display: 'flex',
              flexDirection: 'column',
              gap: 1.5,
              minHeight: 150,
            }}
          >
            {isLoading ? (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  minHeight: 180,
                }}
              >
                <CircularProgress />
              </Box>
            ) : visibleRows.length === 0 ? (
              <Box
                sx={{
                  py: 5,
                  textAlign: 'center',
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 600,
                    color: 'text.secondary',
                  }}
                >
                  Nie znaleziono żadnych wpisów.
                </Typography>

                <Typography
                  variant="body2"
                  color="text.disabled"
                  sx={{ mt: 0.5 }}
                >
                  Zmień kryteria wyszukiwania lub wyczyść filtry.
                </Typography>
              </Box>
            ) : (
              visibleRows.map((row) => (
                <Paper
                  key={`${row.id}-${row.language}`}
                  elevation={0}
                  sx={{
                    p: { xs: 1.75, sm: 2.25 },
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                    backgroundColor: '#1F2937',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: 'rgba(93, 135, 255, 0.55)',
                      backgroundColor: '#243247',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 2,
                    }}
                  >
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 750,
                          color: 'text.primary',
                          overflowWrap: 'anywhere',
                          mb: 1,
                        }}
                      >
                        {row.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          color: 'text.secondary',
                          lineHeight: 1.7,
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          overflowWrap: 'anywhere',
                        }}
                      >
                        {getCleanContent(row.content)}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.25,
                        flexShrink: 0,
                      }}
                    >
                      <Tooltip title="Zmień status publikacji">
                        <span>
                          <IconButton
                            size="small"
                            disabled={isPending}
                            onClick={() => setToggleItem(row)}
                            sx={{
                              color: row.isPublished
                                ? 'success.main'
                                : 'text.secondary',
                            }}
                          >
                            {row.isPublished ? (
                              <VisibilityIcon fontSize="small" />
                            ) : (
                              <VisibilityOffIcon fontSize="small" />
                            )}
                          </IconButton>
                        </span>
                      </Tooltip>

                      <Tooltip title="Edytuj">
                        <span>
                          <IconButton
                            size="small"
                            disabled={isPending || !onEdit}
                            onClick={() => onEdit?.(row.id)}
                            sx={{ color: 'primary.main' }}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </span>
                      </Tooltip>

                      <Tooltip title="Usuń">
                        <span>
                          <IconButton
                            size="small"
                            disabled={isPending}
                            onClick={() => setDeleteItem(row)}
                            sx={{ color: 'error.main' }}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </span>
                      </Tooltip>
                    </Box>
                  </Box>

                  <Divider sx={{ my: 1.5, borderColor: 'divider' }} />

                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 1,
                    }}
                  >
                    <Chip
                      size="small"
                      label={row.language.toUpperCase()}
                      sx={{
                        fontWeight: 700,
                        bgcolor: 'rgba(73, 190, 255, 0.12)',
                        color: 'secondary.main',
                      }}
                    />

                    <Chip
                    size="small"
                    label={
                      row.isPublished
                        ? 'Opublikowane'
                        : 'Nieopublikowane'
                    }
                    variant="outlined"
                    sx={{
                      fontWeight: 600,
                      bgcolor: 'transparent',
                      color: row.isPublished
                        ? 'success.main'
                        : 'text.secondary',
                      borderColor: row.isPublished
                        ? 'success.main'
                        : 'text.secondary',
                    }}
                  />

                    {type === 'technique' && (
                      <Chip
                        size="small"
                        variant="outlined"
                        label={`${parentColumnName ?? 'Metoda'}: ${row.parentName ?? 'Brak'}`}
                        sx={{
                          maxWidth: '100%',
                          color: 'text.secondary',
                          borderColor: 'divider',
                          '& .MuiChip-label': {
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          },
                        }}
                      />
                    )}
                  </Box>
                </Paper>
              ))
            )}
          </Box>

          {!isLoading && filteredRows.length > 0 && (
            <>
              <Divider />

              <Box
                sx={{
                  px: 2,
                  py: 1.75,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 1.5,
                }}
              >
                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Wyświetlono{' '}
                  {Math.min(
                    (page - 1) * PAGE_SIZE + 1,
                    filteredRows.length,
                  )}
                  –
                  {Math.min(
                    page * PAGE_SIZE,
                    filteredRows.length,
                  )}{' '}
                  z {filteredRows.length}
                </Typography>

                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(_, value) => setPage(value)}
                  color="primary"
                  shape="rounded"
                  size="medium"
                />
              </Box>
            </>
          )}
        </Paper>
      </Box>

      {/* MODAL USUWANIA */}
      <FishingDeleteModal
        open={deleteItem !== null}
        type={type}
        title={deleteItem?.title ?? ''}
        loading={deleteMutation.isPending}
        onCancel={() => setDeleteItem(null)}
        onDelete={handleDelete}
      />

      {/* MODAL PUBLIKACJI */}
      <FishingTogglePublicationStatusModal
        open={toggleItem !== null}
        type={type}
        title={toggleItem?.title ?? ''}
        language={toggleItem?.language ?? ''}
        isPublished={toggleItem?.isPublished ?? false}
        loading={toggleMutation.isPending}
        onCancel={() => setToggleItem(null)}
        onToggle={handleToggle}
      />

      <CustomAlert {...alert} />
    </>
  )
}
