
import { useState } from 'react'

import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'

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
  Stack,
  Tooltip,
  Typography,
} from '@mui/material'

import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import VisibilityIcon from '@mui/icons-material/Visibility'
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf'
import VideocamIcon from '@mui/icons-material/Videocam'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'

import AddIcon from '@mui/icons-material/Add'
import SearchIcon from '@mui/icons-material/Search'
import InputAdornment from '@mui/material/InputAdornment'
import TextField from '@mui/material/TextField'

import { ButtonLink } from '../../Components/Links/ButtonLink'

import { getApiUrl } from '../../Api/getApiUrl'

import {
  deleteMaterialFile,
  fetchMaterialFiles,
  materialFilesQueryKey,
  updateMaterialPublicationStatus,
  type MaterialFile,
} from '../../api/material/materialFiles'

import CustomAlert from '../../Components/Alerts/CustomAlert'
import { useAlert } from '../../Components/Alerts/useAlert'
import BaseModal from '../../Components/Modal/BaseModal'
import FiltersPanel, {
  type FilterSelect,
} from '../../Components/Filters/FiltersPanel'

import MaterialTogglePublicationStatusModal from './MaterialTogglePublicationStatusModal/MaterialTogglePublicationStatusModal'

const typeLabels: Record<string, string> = {
  pdf: 'PDF',
  video: 'MP4',
}

const levelLabels: Record<string, string> = {
  beginner: 'Początkujący',
  advanced: 'Zaawansowany',
}

const PAGE_SIZE = 5

function formatCreatedAt(date: string | null | undefined) {
  if (!date) return 'Brak daty'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Brak daty'
  }

  return new Intl.DateTimeFormat('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(parsedDate)
}

export default function MaterialDataTable() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const {
    alert,
    showSuccess,
    showError,
  } = useAlert()

  const [selectedMaterial, setSelectedMaterial] =
    useState<MaterialFile | null>(null)

  const [toggleMaterial, setToggleMaterial] =
    useState<MaterialFile | null>(null)

  const [page, setPage] = useState(1)

  const [searchValue, setSearchValue] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [publicationFilter, setPublicationFilter] = useState('all')
  const [levelFilter, setLevelFilter] = useState<
  'all' | 'beginner' | 'advanced'
>('all')
  const [sortOrder, setSortOrder] = useState('newest')

  const materials = useQuery({
    queryKey: materialFilesQueryKey,
    queryFn: fetchMaterialFiles,
  })

  function closeDeleteModal() {
    setSelectedMaterial(null)
  }

  function closeToggleModal() {
    setToggleMaterial(null)
  }

  const deletion = useMutation({
    mutationFn: deleteMaterialFile,

    onSuccess: async (result) => {
      closeDeleteModal()

      await queryClient.invalidateQueries({
        queryKey: materialFilesQueryKey,
      })

      if (result.file_cleanup_failed) {
        showError(
          'Rekord usunięto, ale nie udało się usunąć pliku z dysku.',
        )
      } else {
        showSuccess('Materiał został usunięty.')
      }
    },

    onError: () => {
      closeDeleteModal()

      showError(
        'Nie udało się usunąć materiału. Spróbuj ponownie.',
      )
    },
  })

  const toggleMutation = useMutation({
    mutationFn: (material: MaterialFile) =>
      updateMaterialPublicationStatus(
        material.id,
        !material.is_published,
      ),

    onSuccess: async (result) => {
      closeToggleModal()

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: materialFilesQueryKey,
        }),

        queryClient.invalidateQueries({
          queryKey: ['material-editor', result.id],
        }),
      ])

      showSuccess(
        result.is_published
          ? 'Materiał został opublikowany.'
          : 'Publikacja materiału została wycofana.',
      )
    },

    onError: () => {
      closeToggleModal()

      showError(
        'Nie udało się zmienić statusu publikacji materiału.',
      )
    },
  })

  const isPending =
    deletion.isPending || toggleMutation.isPending

  const allMaterials = materials.data ?? []

  console.table(
  allMaterials.map((material) => ({
    title: material.title,
    created_at: material.created_at,
    parsedDate: new Date(material.created_at).getTime(),
  })),
)



  const filters: FilterSelect[] = [
    {
      key: 'type',
      label: 'Typ materiału',
      value: typeFilter,
      defaultValue: 'all',
      onChange: (value: string) => {
        setTypeFilter(value)
        setPage(1)
      },
      options: [
        { label: 'Wszystkie typy', value: 'all' },
        { label: 'PDF', value: 'pdf' },
        { label: 'MP4', value: 'video' },
      ],
    },
    {
      key: 'publication',
      label: 'Status publikacji',
      value: publicationFilter,
      defaultValue: 'all',
      onChange: (value: string) => {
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
      key: 'level',
      label: 'Poziom trudności',
      value: levelFilter,
      defaultValue: 'all',
      onChange: (value) => setLevelFilter(value as 'all' | 'beginner' | 'advanced'),
      options: [
        { label: 'Wszystkie poziomy', value: 'all' },
        { label: 'Początkujący', value: 'beginner' },
        { label: 'Zaawansowany', value: 'advanced' },
      ],
    },
    {
      key: 'sort',
      label: 'Sortowanie',
      value: sortOrder,
      defaultValue: 'newest',
      onChange: (value: string) => {
        setSortOrder(value)
        setPage(1)
      },
      options: [
        { label: 'Najnowsze', value: 'newest' },
        { label: 'Najstarsze', value: 'oldest' },
        { label: 'Nazwa A–Z', value: 'name-asc' },
        { label: 'Nazwa Z–A', value: 'name-desc' },
      ],
    },
  ]

  function clearFilters() {
    setSearchValue('')
    setTypeFilter('all')
    setPublicationFilter('all')
    setLevelFilter('all')
    setSortOrder('newest')
    setPage(1)
  }

  // Wyszukiwanie i filtrowanie
  const filteredMaterials = allMaterials.filter((material) => {
    const search = searchValue.trim().toLocaleLowerCase('pl')

    const matchesSearch =
      !search ||
      material.title.toLocaleLowerCase('pl').includes(search) ||
      (material.description ?? '')
        .toLocaleLowerCase('pl')
        .includes(search)

    const matchesType =
      typeFilter === 'all' ||
      material.type === typeFilter

    const matchesPublication =
      publicationFilter === 'all' ||
      (publicationFilter === 'published' && material.is_published) ||
      (publicationFilter === 'draft' && !material.is_published)

    const matchesLevel =
      levelFilter === 'all' ||
      material.levels?.includes(levelFilter)

    return (
      matchesSearch &&
      matchesType &&
      matchesPublication &&
      matchesLevel
    )
  })


  const sortedMaterials = [...filteredMaterials].sort((a, b) => {
    switch (sortOrder) {
      case 'oldest':
        return (
          new Date(a.created_at).getTime() -
          new Date(b.created_at).getTime()
        )

      case 'name-asc':
        return a.title.localeCompare(b.title, 'pl')

      case 'name-desc':
        return b.title.localeCompare(a.title, 'pl')

      case 'newest':
      default:
        return (
          new Date(b.created_at).getTime() -
          new Date(a.created_at).getTime()
        )
    }
  })

  // Paginacja po filtrowaniu i sortowaniu
  const pageCount = Math.ceil(
    sortedMaterials.length / PAGE_SIZE,
  )

  const currentPage = Math.min(page, Math.max(pageCount, 1))

  const visibleMaterials = sortedMaterials.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  )

  function openMaterialFile(material: MaterialFile) {
    window.open(
      new URL(material.file_url, getApiUrl()).href,
      '_blank',
      'noopener,noreferrer',
    )
  }

  if (materials.isError) {
    return (
      <Alert severity="error">
        Nie udało się pobrać listy materiałów.
      </Alert>
    )
  }

  if (materials.isPending) {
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
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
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
            placeholder="Szukaj po nazwie lub opisie..."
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
            to="/material/create"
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
            Dodaj materiał
          </ButtonLink>
        </Box>

        {/* Filtry poniżej wyszukiwarki */}
        <FiltersPanel
          filters={filters}
          onClear={clearFilters}
          resultCount={sortedMaterials.length}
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
              <Typography
                variant="h6"
                sx={{ fontWeight: 700 }}
              >
                Lista materiałów
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                Wszystkie materiały edukacyjne w systemie
              </Typography>
            </Box>

            <Chip
              label={`${sortedMaterials.length} materiałów`}
              color="primary"
              variant="outlined"
              sx={{ fontWeight: 600 }}
            />
          </Box>

          <Divider />

          {allMaterials.length === 0 ? (
            <Box
              sx={{
                py: 7,
                px: 2,
                textAlign: 'center',
              }}
            >
              <Typography
                variant="h6"
                sx={{ fontWeight: 600, mb: 1 }}
              >
                Brak materiałów
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                Nie dodano jeszcze żadnych materiałów edukacyjnych.
              </Typography>
            </Box>
          ) : sortedMaterials.length === 0 ? (
            <Box
              sx={{
                py: 7,
                px: 2,
                textAlign: 'center',
              }}
            >
              <Typography
                variant="h6"
                sx={{ fontWeight: 600, mb: 1 }}
              >
                Brak wyników
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2 }}
              >
                Nie znaleziono materiałów spełniających wybrane kryteria.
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
              {visibleMaterials.map((material, index) => {
                const isPdf = material.type === 'pdf'

                const description =
                  material.description
                    ?.replace(/\\+r\\+n|\\+n|\r?\n/g, ' ')
                    .replace(/\s+/g, ' ')
                    .trim() || 'Brak opisu'

                const levels =
                  material.levels?.length
                    ? material.levels.map(
                        (level) => levelLabels[level] ?? level,
                      )
                    : ['Brak']

                return (
                  <Box key={material.id}>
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
                      <Box
                        sx={{
                          width: 52,
                          height: 52,
                          flexShrink: 0,
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: isPdf
                            ? 'rgba(250, 137, 107, 0.12)'
                            : 'rgba(93, 135, 255, 0.12)',
                        }}
                      >
                        {isPdf ? (
                          <PictureAsPdfIcon
                            sx={{
                              fontSize: 27,
                              color: 'error.light',
                            }}
                          />
                        ) : (
                          <VideocamIcon
                            sx={{
                              fontSize: 27,
                              color: 'primary.light',
                            }}
                          />
                        )}
                      </Box>

                      <Box
                        sx={{
                          flex: 1,
                          minWidth: 0,
                        }}
                      >
                        {/* Tytuł */}
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 750,
                            fontSize: { xs: '1rem', sm: '1.15rem' },
                            letterSpacing: '-0.3px',
                            mb: 0.5,
                            overflowWrap: 'anywhere',
                            lineHeight: 1.35,
                          }}
                        >
                          {material.title}
                        </Typography>

                        {/* Data utworzenia pod tytułem */}
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.7,
                            mb: 1.5,
                          }}
                        >
                          <CalendarTodayIcon
                            sx={{
                              fontSize: 15,
                              color: 'text.secondary',
                            }}
                          />

                          <Typography
                            variant="caption"
                            color="text.secondary"
                          >
                            Utworzono: {formatCreatedAt(material.created_at)}
                          </Typography>
                        </Box>

                        {/* Kreska oddzielająca informacje od tagów */}
                        <Divider
                          sx={{
                            mb: 1.2,
                            borderColor: 'divider',
                          }}
                        />

                        {/* Tagi */}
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
                            label={typeLabels[material.type] ?? material.type}
                            variant="outlined"
                            sx={{ fontWeight: 600 }}
                          />

                          {levels.map((level) => (
                            <Chip
                              key={level}
                              size="small"
                              label={level}
                              variant="outlined"
                              color="default"
                            />
                          ))}

                          <Chip
                            size="small"
                            variant="outlined"
                            label={
                              material.is_published
                                ? 'Opublikowany'
                                : 'Nieopublikowany'
                            }
                            color={
                              material.is_published
                                ? 'success'
                                : 'default'
                            }
                            sx={{ fontWeight: 600 }}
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
                              onClick={() => setToggleMaterial(material)}
                            >
                              <VisibilityIcon
                                sx={{
                                  color: material.is_published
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
                              onClick={() => {
                                void navigate({
                                  to: '/material/$id/update',
                                  params: {
                                    id: String(material.id),
                                  },
                                })
                              }}
                            >
                              <EditIcon color="primary" />
                            </IconButton>
                          </span>
                        </Tooltip>

                        <Tooltip title="Otwórz plik">
                          <span>
                            <IconButton
                              size="small"
                              disabled={isPending}
                              onClick={() => openMaterialFile(material)}
                            >
                              <OpenInNewIcon color="primary" />
                            </IconButton>
                          </span>
                        </Tooltip>

                        <Tooltip title="Usuń">
                          <span>
                            <IconButton
                              size="small"
                              disabled={isPending}
                              onClick={() => setSelectedMaterial(material)}
                            >
                              <DeleteIcon color="error" />
                            </IconButton>
                          </span>
                        </Tooltip>
                      </Box>
                    </Box>

                    {index !== visibleMaterials.length - 1 && (
                      <Divider />
                    )}
                  </Box>
                )
              })}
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

      <MaterialTogglePublicationStatusModal
        open={toggleMaterial !== null}
        materialName={toggleMaterial?.title ?? ''}
        isPublished={toggleMaterial?.is_published ?? false}
        loading={toggleMutation.isPending}
        onCancel={closeToggleModal}
        onToggle={() => {
          if (toggleMaterial && !isPending) {
            toggleMutation.mutate(toggleMaterial)
          }
        }}
      />

      <BaseModal
        open={selectedMaterial !== null}
        handleClose={
          deletion.isPending
            ? undefined
            : closeDeleteModal
        }
        headerText="Usuń materiał"
        bodyText={`Czy na pewno chcesz usunąć materiał „${selectedMaterial?.title ?? ''}”? Plik również zostanie usunięty.`}
        variant="error"
      >
        <Stack
          spacing={2}
          direction="row"
          sx={{ pt: 3 }}
        >
          <Button
            variant="contained"
            color="error"
            loading={deletion.isPending}
            disabled={!selectedMaterial}
            onClick={() => {
              if (selectedMaterial && !isPending) {
                deletion.mutate(selectedMaterial.id)
              }
            }}
          >
            Usuń materiał
          </Button>

          <Button
            onClick={closeDeleteModal}
            disabled={deletion.isPending}
            autoFocus
          >
            Anuluj
          </Button>
        </Stack>
      </BaseModal>

      <CustomAlert {...alert} />
    </>
  )
}
