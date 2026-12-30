
import { useMemo, useState } from 'react'

import {
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  Pagination,
  Paper,
  TextField,
  Tooltip,
  Typography,
  InputAdornment,
} from '@mui/material'

import AddIcon from '@mui/icons-material/Add'
import SearchIcon from '@mui/icons-material/Search'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'

import { useNavigate } from '@tanstack/react-router'

import { useFetchFish } from '../../../../hooks/useFetchFish'

import FiltersPanel, {
  type FilterSelect,
} from '../../../../Components/Filters/FiltersPanel'

import type { FishResponse } from '../../../../api/fish/fishSchema'
import type { ReturnedAlert } from '../../../../Components/Alerts/useAlert'
import CustomAlert from '../../../../Components/Alerts/CustomAlert'
import { useSelectedFish, type SelectedFish } from '../../../Fish/hooks/useSelectedFish'
import { useUpdateFish } from '../../../Fish/components/FishTable/useUpdateFish'
import { useDeleteFish } from '../../../Fish/components/FishTable/useDeleteFish'
import { useToggleFishPublicationStatus } from '../../../Fish/components/FishTable/useToggleFishPublicationStatus'
import FishDeleteModal from '../../../Fish/components/FishDeleteModal/FishDeleteModal'
import FishTogglePublicationStatusModal from '../../../Fish/components/FishTogglePublicationStatusModal/FishTogglePublicationStatusModal'

type ActiveModal = 'delete' | 'toggle' | null

const PAGE_SIZE = 5

const getCleanContent = (content?: string) => {
  return (
    content
      ?.replace(/\\+r\\+n|\\+n|\r?\n/g, ' ')
      .replace(/\s+/g, ' ')
      .trim() || 'Brak opisu.'
  )
}

export default function FishDataTable() {
  const navigate = useNavigate()

  const { data, refetch } = useFetchFish(false)

  const { selectedFish, setSelectedFish } = useSelectedFish()

  const [activeModal, setActiveModal] =
    useState<ActiveModal>(null)

  const [search, setSearch] = useState('')
  const [language, setLanguage] = useState('all')
  const [publication, setPublication] = useState('all')
  const [family, setFamily] = useState('all')
  const [invasive, setInvasive] = useState('all')
  const [sort, setSort] = useState('az')
  const [page, setPage] = useState(1)

  const { handleUpdate } = useUpdateFish()

  const {
    mutation: deleteMutation,
    alert: deleteAlert,
  } = useDeleteFish(refetch)

  const {
    mutation: togglePublicationMutation,
    alert: togglePublicationAlert,
  } = useToggleFishPublicationStatus(refetch)

  const rows = data ?? []

  console.log('ADRESY ZDJĘĆ:', rows.map((fish) => ({
  name: fish.name,
  image: fish.image,
})))

  const isPending =
    deleteMutation.isPending ||
    togglePublicationMutation.isPending

  const handleOpenDeleteModal = (fish: SelectedFish) => {
    setSelectedFish(fish)
    setActiveModal('delete')
  }

  const handleOpenToggleModal = (fish: SelectedFish) => {
    setSelectedFish(fish)
    setActiveModal('toggle')
  }

  const handleCloseModal = () => {
    setActiveModal(null)
    setSelectedFish(null)
  }

  const handleDeleteFish = () => {
    if (!selectedFish || deleteMutation.isPending) {
      return
    }

    deleteMutation.mutate(selectedFish.id, {
      onSuccess: () => {
        handleCloseModal()
      },
    })
  }

  const handleCancelDeleteFish = () => {
    if (!deleteMutation.isPending) {
      handleCloseModal()
    }
  }

  const handleToggleFishPublicationStatus = () => {
    if (!selectedFish || togglePublicationMutation.isPending) {
      return
    }

    togglePublicationMutation.mutate(
      {
        id: selectedFish.id,
        language: selectedFish.language,
      },
      {
        onSuccess: () => {
          handleCloseModal()
        },
      },
    )
  }

  const handleCancelToggleFishPublicationStatus = () => {
    if (!togglePublicationMutation.isPending) {
      handleCloseModal()
    }
  }

  // Rodziny dostępne w pobranych danych
  const familyOptions = useMemo(() => {
    const families = [
      ...new Set(
        rows
          .map((fish) => fish.family?.trim())
          .filter((value): value is string => Boolean(value)),
      ),
    ]

    return [
      { label: 'Wszystkie rodziny', value: 'all' },
      ...families
        .sort((a, b) => a.localeCompare(b, 'pl'))
        .map((value) => ({
          label: value,
          value,
        })),
    ]
  }, [rows])

  const filteredRows = useMemo(() => {
    let result = [...rows]

    const normalizedSearch = search.trim().toLocaleLowerCase('pl')

    if (normalizedSearch) {
      result = result.filter((fish) => {
        const name = fish.name?.toLocaleLowerCase('pl') ?? ''
        const latinName = fish.latinName?.toLocaleLowerCase('pl') ?? ''
        const description = getCleanContent(fish.description)
          .toLocaleLowerCase('pl')

        return (
          name.includes(normalizedSearch) ||
          latinName.includes(normalizedSearch) ||
          description.includes(normalizedSearch)
        )
      })
    }

    if (language !== 'all') {
      result = result.filter(
        (fish) => fish.language === language,
      )
    }

    if (publication !== 'all') {
      result = result.filter((fish) =>
        publication === 'published'
          ? fish.isPublished
          : !fish.isPublished,
      )
    }

    if (family !== 'all') {
      result = result.filter(
        (fish) => fish.family === family,
      )
    }

    if (invasive !== 'all') {
      result = result.filter((fish) =>
        invasive === 'yes'
          ? fish.isInvasive
          : !fish.isInvasive,
      )
    }

    result.sort((a, b) => {
      switch (sort) {
        case 'za':
          return b.name.localeCompare(a.name, 'pl')

        case 'newest':
          return Number(b.id) - Number(a.id)

        case 'oldest':
          return Number(a.id) - Number(b.id)

        case 'az':
        default:
          return a.name.localeCompare(b.name, 'pl')
      }
    })

    return result
  }, [rows, search, language, publication, family, invasive, sort])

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
    setFamily('all')
    setInvasive('all')
    setSort('az')
    setPage(1)
  }

  const filters: FilterSelect[] = [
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
      onChange: (value) => {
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
      onChange: (value) => {
        setPublication(value)
        resetPage()
      },
    },
    {
      key: 'family',
      label: 'Rodzina',
      value: family,
      defaultValue: 'all',
      options: familyOptions,
      onChange: (value) => {
        setFamily(value)
        resetPage()
      },
    },
    {
      key: 'invasive',
      label: 'Gatunek inwazyjny',
      value: invasive,
      defaultValue: 'all',
      options: [
        { label: 'Wszystkie', value: 'all' },
        { label: 'Inwazyjne', value: 'yes' },
        { label: 'Nieinwazyjne', value: 'no' },
      ],
      onChange: (value) => {
        setInvasive(value)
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
      onChange: (value) => {
        setSort(value)
        resetPage()
      },
    },
  ]

  const handleEdit = (fish: FishResponse) => {
    handleUpdate(fish.id, fish.language)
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
        {/* WYSZUKIWARKA */}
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
            placeholder="Szukaj po nazwie, nazwie łacińskiej lub opisie..."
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
            onClick={() => navigate({ to: '/fish/create' })}
            sx={{
              height: 48,
              px: 2.5,
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 650,
              whiteSpace: 'nowrap',
            }}
          >
            Dodaj rybę
          </Button>
        </Box>

        {/* FILTRY */}
        <FiltersPanel
          filters={filters}
          onClear={clearFilters}
          resultCount={filteredRows.length}
        />

        {/* LISTA RYB */}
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
              Lista ryb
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
            {visibleRows.length === 0 ? (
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
                  Nie znaleziono żadnych ryb.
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
              visibleRows.map((fish) => (
                <Paper
                  key={`${fish.id}-${fish.language}`}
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
                    {/* INFORMACJE O RYBIE */}
                    <Box
                      sx={{
                        display: 'flex',
                        flex: 1,
                        minWidth: 0,
                      }}
                    >
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography
                          variant="subtitle1"
                          sx={{
                            fontWeight: 750,
                            color: 'text.primary',
                            overflowWrap: 'anywhere',
                            mb: 0.25,
                          }}
                        >
                          {fish.name}
                        </Typography>

                        <Typography
                          variant="body2"
                          sx={{
                            color: 'secondary.main',
                            fontStyle: 'italic',
                            mb: 1,
                          }}
                        >
                          {fish.latinName || 'Brak nazwy łacińskiej'}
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
                          {getCleanContent(fish.description)}
                        </Typography>

                        {fish.family && (
                          <Typography
                            variant="caption"
                            sx={{
                              display: 'block',
                              mt: 1,
                              color: 'text.secondary',
                            }}
                          >
                            Rodzina: {fish.family}
                          </Typography>
                        )}
                      </Box>
                    </Box>

                    {/* IKONY AKCJI */}
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.5,
                        flexShrink: 0,
                      }}
                    >
                      <Tooltip title="Zmień status publikacji">
                        <span>
                          <IconButton
                            size="medium"
                            disabled={isPending}
                            onClick={() =>
                              handleOpenToggleModal({
                                id: fish.id,
                                name: fish.name,
                                language: fish.language,
                              })
                            }
                            sx={{
                              color: fish.isPublished
                                ? 'success.main'
                                : 'text.secondary',
                            }}
                          >
                            {fish.isPublished ? (
                              <VisibilityIcon fontSize="medium" />
                            ) : (
                              <VisibilityOffIcon fontSize="medium" />
                            )}
                          </IconButton>
                        </span>
                      </Tooltip>

                      <Tooltip title="Edytuj">
                        <span>
                          <IconButton
                            size="medium"
                            disabled={isPending}
                            onClick={() => handleEdit(fish)}
                            sx={{ color: 'primary.main' }}
                          >
                            <EditIcon fontSize="medium" />
                          </IconButton>
                        </span>
                      </Tooltip>

                      <Tooltip title="Usuń">
                        <span>
                          <IconButton
                            size="medium"
                            disabled={isPending}
                            onClick={() =>
                              handleOpenDeleteModal({
                                id: fish.id,
                                name: fish.name,
                                language: fish.language,
                              })
                            }
                            sx={{ color: 'error.main' }}
                          >
                            <DeleteIcon fontSize="medium" />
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
                      label={fish.language.toUpperCase()}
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
                      label={
                        fish.isPublished
                          ? 'Opublikowane'
                          : 'Nieopublikowane'
                      }
                      variant="outlined"
                      sx={{
                        fontWeight: 600,
                        bgcolor: 'transparent',
                        color: fish.isPublished
                          ? 'success.main'
                          : 'text.secondary',
                        borderColor: fish.isPublished
                          ? 'success.main'
                          : 'text.secondary',
                      }}
                    />

                    <Chip
                      size="small"
                      label={
                        fish.isInvasive
                          ? 'Gatunek inwazyjny'
                          : 'Nieinwazyjny'
                      }
                      variant="outlined"
                      sx={{
                        fontWeight: 600,
                        bgcolor: 'transparent',
                        color: fish.isInvasive
                          ? 'warning.main'
                          : 'text.secondary',
                        borderColor: fish.isInvasive
                          ? 'warning.main'
                          : 'text.secondary',
                      }}
                    />
                  </Box>
                </Paper>
              ))
            )}
          </Box>

          {filteredRows.length > 0 && (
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
      <FishDeleteModal
        open={activeModal === 'delete'}
        fishName={selectedFish?.name ?? ''}
        loading={deleteMutation.isPending}
        onCancel={handleCancelDeleteFish}
        onDelete={handleDeleteFish}
      />

      {/* MODAL PUBLIKACJI */}
      <FishTogglePublicationStatusModal
        open={activeModal === 'toggle'}
        fishName={selectedFish?.name ?? ''}
        loading={togglePublicationMutation.isPending}
        onCancel={handleCancelToggleFishPublicationStatus}
        onToggle={handleToggleFishPublicationStatus}
      />

      <AlertSection
        deleteAlert={deleteAlert}
        togglePublicationAlert={togglePublicationAlert}
      />
    </>
  )
}

type AlertSectionProps = {
  deleteAlert: ReturnedAlert
  togglePublicationAlert: ReturnedAlert
}

function AlertSection({
  deleteAlert,
  togglePublicationAlert,
}: AlertSectionProps) {
  return (
    <>
      <CustomAlert {...deleteAlert} />
      <CustomAlert {...togglePublicationAlert} />
    </>
  )
}
