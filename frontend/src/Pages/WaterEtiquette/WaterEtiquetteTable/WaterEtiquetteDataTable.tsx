
import { useMemo, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'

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
  Tooltip,
  Typography,
} from '@mui/material'

import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityIcon from '@mui/icons-material/Visibility'
import SearchIcon from '@mui/icons-material/Search'
import InputAdornment from '@mui/material/InputAdornment'
import TextField from '@mui/material/TextField'

import AddIcon from '@mui/icons-material/Add'

import { ButtonLink } from '../../../Components/Links/ButtonLink'
import CustomAlert from '../../../Components/Alerts/CustomAlert'
import { useAlert } from '../../../Components/Alerts/useAlert'
import FiltersPanel, {
  type FilterSelect,
} from '../../../Components/Filters/FiltersPanel'

import type { WaterEtiquette } from '../../../api/waterEtiquette/waterEtiquetteSchema'

import { useFetchWaterEtiquette } from './useFetchWaterEtiquette'
import { useDeleteWaterEtiquetteTip } from './useDeleteWaterEtiquetteTip'
import { useToggleWaterEtiquetteTipPublicationStatus } from './useToggleWaterEtiquetteTipPublicationStatus'

import WaterEtiquetteDeleteModal from '../WaterEtiquetteDeleteModal/WaterEtiquetteDeleteModal'
import WaterEtiquetteTogglePublicationStatusModal from '../WaterEtiquetteTogglePublicationStatusModal/WaterEtiquetteTogglePublicationStatusModal'

const PAGE_SIZE = 5

const languageLabels: Record<string, string> = {
  pl: 'PL',
  en: 'EN',
}

function normalizeDescription(description: string) {
  return (
    description
      ?.replace(/\\+r\\+n|\\+n|\r?\n/g, ' ')
      .replace(/\s+/g, ' ')
      .trim() || 'Brak opisu'
  )
}

export default function WaterEtiquetteDataTable() {
  const navigate = useNavigate()

  const {
    data,
    isLoading,
    isError,
  } = useFetchWaterEtiquette()

  const [deleteWaterEtiquette, setDeleteWaterEtiquette] =
    useState<WaterEtiquette | null>(null)

  const [toggleWaterEtiquette, setToggleWaterEtiquette] =
    useState<WaterEtiquette | null>(null)

  const [page, setPage] = useState(1)
  const [searchValue, setSearchValue] = useState('')
  const [languageFilter, setLanguageFilter] = useState('all')
  const [publicationFilter, setPublicationFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState('newest')

  const {
    mutation: deleteMutation,
    alert: deleteAlert,
  } = useDeleteWaterEtiquetteTip()

  const {
    mutation: toggleMutation,
    alert: toggleAlert,
  } = useToggleWaterEtiquetteTipPublicationStatus()

  const isPending =
    deleteMutation.isPending || toggleMutation.isPending

  const allItems = data ?? []

  function handleUpdate(id: number) {
    void navigate({
      to: '/waterEtiquette/$id/update',
      params: {
        id: String(id),
      },
    })
  }

  function closeDeleteModal() {
    setDeleteWaterEtiquette(null)
  }

  function closeToggleModal() {
    setToggleWaterEtiquette(null)
  }

  function handleDelete() {
    if (!deleteWaterEtiquette || deleteMutation.isPending) {
      return
    }

    deleteMutation.mutate(deleteWaterEtiquette.id, {
      onSuccess: () => {
        setDeleteWaterEtiquette(null)
      },
    })
  }

  function handleToggle() {
    if (!toggleWaterEtiquette || toggleMutation.isPending) {
      return
    }

    toggleMutation.mutate(
      {
        id: toggleWaterEtiquette.id,
        language: toggleWaterEtiquette.language,
      },
      {
        onSuccess: () => {
          setToggleWaterEtiquette(null)
        },
      },
    )
  }

  const filters: FilterSelect[] = [
    {
      key: 'language',
      label: 'Język',
      value: languageFilter,
      defaultValue: 'all',
      onChange: (value) => {
        setLanguageFilter(value)
        setPage(1)
      },
      options: [
        { label: 'Wszystkie języki', value: 'all' },
        { label: 'Polski', value: 'pl' },
        { label: 'Angielski', value: 'en' },
      ],
    },
    {
      key: 'publication',
      label: 'Status publikacji',
      value: publicationFilter,
      defaultValue: 'all',
      onChange: (value) => {
        setPublicationFilter(value)
        setPage(1)
      },
      options: [
        { label: 'Wszystkie statusy', value: 'all' },
        { label: 'Opublikowane', value: 'published' },
        { label: 'Nieopublikowane', value: 'draft' },
      ],
    },
    {
      key: 'sort',
      label: 'Sortowanie',
      value: sortOrder,
      defaultValue: 'newest',
      onChange: (value) => {
        setSortOrder(value)
        setPage(1)
      },
      options: [
        { label: 'Nazwa A–Z', value: 'name-asc' },
        { label: 'Nazwa Z–A', value: 'name-desc' },
      ],
    },
  ]

  function clearFilters() {
    setSearchValue('')
    setLanguageFilter('all')
    setPublicationFilter('all')
    setSortOrder('newest')
    setPage(1)
  }

  const filteredItems = useMemo(() => {
    const search = searchValue.trim().toLocaleLowerCase('pl')

    return allItems.filter((item) => {
      const description = normalizeDescription(item.description)

      const matchesSearch =
        !search ||
        item.title.toLocaleLowerCase('pl').includes(search) ||
        description.toLocaleLowerCase('pl').includes(search)

      const matchesLanguage =
        languageFilter === 'all' ||
        item.language === languageFilter

      const matchesPublication =
        publicationFilter === 'all' ||
        (publicationFilter === 'published' && item.isPublished) ||
        (publicationFilter === 'draft' && !item.isPublished)

      return (
        matchesSearch &&
        matchesLanguage &&
        matchesPublication
      )
    })
  }, [
    allItems,
    searchValue,
    languageFilter,
    publicationFilter,
  ])

  const sortedItems = useMemo(() => {
    return [...filteredItems].sort((a, b) => {
      switch (sortOrder) {
        case 'name-asc':
          return a.title.localeCompare(b.title, 'pl')

        case 'name-desc':
          return b.title.localeCompare(a.title, 'pl')

        default:
          return b.id - a.id
      }
    })
  }, [filteredItems, sortOrder])

  const pageCount = Math.ceil(sortedItems.length / PAGE_SIZE)
  const currentPage = Math.min(page, Math.max(pageCount, 1))

  const visibleItems = sortedItems.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  )

  if (isError && !data) {
    return (
      <Alert severity="error">
        Nie udało się pobrać porad.
      </Alert>
    )
  }

  if (isLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          py: 8,
        }}
      >
        <CircularProgress />
      </Box>
    )
  }

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2.5,
          width: '100%',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            width: '100%',
          }}
        >
          <TextField
            value={searchValue}
            onChange={(event) => {
              setSearchValue(event.target.value)
              setPage(1)
            }}
            placeholder="Szukaj po tytule lub opisie..."
            sx={{
              width: { xs: '100%', sm: '35%' },
              '& .MuiOutlinedInput-root': {
                height: 48,
                borderRadius: 3,
                backgroundColor: 'background.paper',
              },
            }}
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

          <ButtonLink
            to="/waterEtiquette/create"
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              height: 48,
              px: 2.5,
              borderRadius: 2,
              whiteSpace: 'nowrap',
              textTransform: 'none',
              flexShrink: 0,
            }}
          >
            Dodaj poradę
          </ButtonLink>
        </Box>

        <FiltersPanel
          filters={filters}
          onClear={clearFilters}
          resultCount={sortedItems.length}
        />

  
        <Paper
          elevation={0}
          sx={{
            width: '100%',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 2,
            overflow: 'hidden',
            backgroundColor: 'background.paper',
          }}
        >
          <Box
            sx={{
              px: { xs: 2, sm: 3 },
              py: 2.5,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Lista porad
              </Typography>

   
            </Box>


          </Box>

          <Divider />

          {allItems.length === 0 ? (
            <Box sx={{ py: 7, px: 2, textAlign: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Brak porad
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Nie dodano jeszcze żadnych porad.
              </Typography>
            </Box>
          ) : sortedItems.length === 0 ? (
            <Box sx={{ py: 7, px: 2, textAlign: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Brak wyników
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2 }}
              >
                Nie znaleziono porad spełniających wybrane kryteria.
              </Typography>

              <Button
                variant="outlined"
                onClick={clearFilters}
                sx={{ textTransform: 'none' }}
              >
                Wyczyść filtry
              </Button>
            </Box>
          ) : (
            <Box>
              {visibleItems.map((item, index) => (
                <Box key={`${item.id}-${item.language}`}>
                  <Box
                    sx={{
                      px: { xs: 2, sm: 3 },
                      py: 2.5,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      transition: 'background-color 0.2s ease',
                      '&:hover': {
                        backgroundColor: 'rgba(93, 135, 255, 0.045)',
                      },
                    }}
                  >
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 750,
                          fontSize: { xs: '1rem', sm: '1.15rem' },
                          letterSpacing: '-0.3px',
                          mb: 1,
                          overflowWrap: 'anywhere',
                          lineHeight: 1.35,
                        }}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mb: 1.5,
                          whiteSpace: 'pre-line',
                          overflowWrap: 'anywhere',
                          lineHeight: 1.6,
                        }}
                      >
                        {normalizeDescription(item.description)}
                      </Typography>

                      <Divider sx={{ mb: 1.2 }} />

                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: 0.8,
                        }}
                      >
                        <Chip
                          size="small"
                          label={languageLabels[item.language] ?? item.language.toUpperCase()}
                          variant="outlined"
                          sx={{
                            fontWeight: 700,
                            bgcolor: 'transparent',
                            color: 'secondary.main',
                            borderColor: 'secondary.main',
                          }}
                        />

                        <Chip
                          size="small"
                          label={item.isPublished ? 'Opublikowana' : 'Nieopublikowana'}
                          variant="outlined"
                          sx={{
                            fontWeight: 600,
                            bgcolor: 'transparent',
                            color: item.isPublished
                              ? 'success.main'
                              : 'text.secondary',
                            borderColor: item.isPublished
                              ? 'success.main'
                              : 'text.secondary',
                          }}
                        />
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 0.5,
                        flexShrink: 0,
                      }}
                    >
                      <Tooltip title="Zmień status publikacji">
                        <span>
                          <IconButton
                            size="small"
                            disabled={isPending}
                            onClick={() => setToggleWaterEtiquette(item)}
                          >
                            <VisibilityIcon
                              sx={{
                                color: item.isPublished
                                  ? 'success.main'
                                  : 'text.secondary',
                              }}
                            />
                          </IconButton>
                        </span>
                      </Tooltip>

                      <Tooltip title="Edytuj">
                        <span>
                          <IconButton
                            size="small"
                            disabled={isPending}
                            onClick={() => handleUpdate(item.id)}
                          >
                            <EditIcon color="primary" />
                          </IconButton>
                        </span>
                      </Tooltip>

                      <Tooltip title="Usuń">
                        <span>
                          <IconButton
                            size="small"
                            disabled={isPending}
                            onClick={() => setDeleteWaterEtiquette(item)}
                          >
                            <DeleteIcon color="error" />
                          </IconButton>
                        </span>
                      </Tooltip>
                    </Box>
                  </Box>

                  {index !== visibleItems.length - 1 && <Divider />}
                </Box>
              ))}
            </Box>
          )}

          {pageCount > 1 && (
            <>
              <Divider />

              <Box
                sx={{
                  py: 2,
                  px: 3,
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <Pagination
                  count={pageCount}
                  page={currentPage}
                  onChange={(_, value) => setPage(value)}
                  color="primary"
                  shape="rounded"
                />
              </Box>
            </>
          )}
        </Paper>
      </Box>

      <WaterEtiquetteTogglePublicationStatusModal
        open={toggleWaterEtiquette !== null}
        title={toggleWaterEtiquette?.title ?? ''}
        language={toggleWaterEtiquette?.language ?? ''}
        isPublished={toggleWaterEtiquette?.isPublished ?? false}
        loading={toggleMutation.isPending}
        onCancel={closeToggleModal}
        onToggle={handleToggle}
      />

      <WaterEtiquetteDeleteModal
        open={deleteWaterEtiquette !== null}
        title={deleteWaterEtiquette?.title ?? ''}
        loading={deleteMutation.isPending}
        onCancel={closeDeleteModal}
        onDelete={handleDelete}
      />

      <CustomAlert {...deleteAlert} />
      <CustomAlert {...toggleAlert} />
    </>
  )
}
