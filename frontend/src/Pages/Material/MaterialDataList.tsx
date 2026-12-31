import { useMemo, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  IconButton,
  Stack,
  Tooltip,
} from '@mui/material'

import OpenInNewIcon from '@mui/icons-material/OpenInNew'

import { ButtonLink } from '../../Components/Links/ButtonLink'
import CustomAlert from '../../Components/Alerts/CustomAlert'
import { useAlert } from '../../Components/Alerts/useAlert'
import BaseModal from '../../Components/Modal/BaseModal'
import FiltersPanel, {
  type FilterSelect,
} from '../../Components/Filters/FiltersPanel'

import PageToolbar from '../../Components/Page/PageToolbar'
import SearchField from '../../Components/Page/SearchField'
import ListSection from '../../Components/Page/ListSection'
import ItemCard from '../../Components/Page/ItemCard'
import ItemActions from '../../Components/Page/ItemActions'
import StatusChip from '../../Components/Page/StatusChip'
import { usePagination } from '../../Components/Page/usePagination'

import { getApiUrl } from '../../api/getApiUrl'

import {
  deleteMaterialFile,
  fetchMaterialFiles,
  materialFilesQueryKey,
  updateMaterialPublicationStatus,
  type MaterialFile,
  type MaterialLevel,
} from '../../api/material/materialFiles'

import MaterialTogglePublicationStatusModal from './MaterialTogglePublicationStatusModal/MaterialTogglePublicationStatusModal'
import { primaryActionSx } from '../../Components/Page/styles'
import { Add } from '@mui/icons-material'

const typeLabels: Record<string, string> = {
  pdf: 'PDF',
  video: 'MP4',
}

const levelLabels: Record<string, string> = {
  beginner: 'Początkujący',
  advanced: 'Zaawansowany',
}

function normalizeDescription(description?: string | null) {
  return (
    description
      ?.replace(/\\+r\\+n|\\+n|\r?\n/g, ' ')
      .replace(/\s+/g, ' ')
      .trim() || 'Brak opisu'
  )
}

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

function getTimestamp(date: string | null | undefined) {
  if (!date) return 0

  const timestamp = new Date(date).getTime()

  return Number.isNaN(timestamp) ? 0 : timestamp
}

export default function MaterialDataList() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const { alert, showSuccess, showError } = useAlert()

  const [selectedMaterial, setSelectedMaterial] =
    useState<MaterialFile | null>(null)

  const [toggleMaterial, setToggleMaterial] =
    useState<MaterialFile | null>(null)

  const [searchValue, setSearchValue] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [publicationFilter, setPublicationFilter] = useState('all')
  const [levelFilter, setLevelFilter] = useState<MaterialLevel | 'all'>('all')
  const [sortOrder, setSortOrder] = useState('newest')

  const materials = useQuery({
    queryKey: materialFilesQueryKey,
    queryFn: fetchMaterialFiles,
  })

  const deletion = useMutation({
    mutationFn: deleteMaterialFile,

    onSuccess: async (result) => {
      setSelectedMaterial(null)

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
      setSelectedMaterial(null)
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
      setToggleMaterial(null)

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
      setToggleMaterial(null)
      showError(
        'Nie udało się zmienić statusu publikacji materiału.',
      )
    },
  })

  const isPending = deletion.isPending || toggleMutation.isPending

  const allMaterials = materials.data ?? []

  const filteredMaterials = useMemo(() => {
    const search = searchValue.trim().toLocaleLowerCase('pl')

    return allMaterials.filter((material) => {
      const matchesSearch =
        !search ||
        material.title.toLocaleLowerCase('pl').includes(search) ||
        (material.description ?? '')
          .toLocaleLowerCase('pl')
          .includes(search)

      const matchesType =
        typeFilter === 'all' || material.type === typeFilter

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
  }, [
    allMaterials,
    searchValue,
    typeFilter,
    publicationFilter,
    levelFilter,
  ])

  const sortedMaterials = useMemo(() => {
    return [...filteredMaterials].sort((a, b) => {
      switch (sortOrder) {
        case 'oldest':
          return (
            getTimestamp(a.created_at) -
            getTimestamp(b.created_at)
          )

        case 'name-asc':
          return a.title.localeCompare(b.title, 'pl')

        case 'name-desc':
          return b.title.localeCompare(a.title, 'pl')

        case 'newest':
        default:
          return (
            getTimestamp(b.created_at) -
            getTimestamp(a.created_at)
          )
      }
    })
  }, [filteredMaterials, sortOrder])

  const { visibleItems, ...pagination } =
    usePagination(sortedMaterials)

  const resetPage = () => {
    pagination.setPage(1)
  }

  const filters: FilterSelect[] = [
    {
      key: 'type',
      label: 'Typ materiału',
      value: typeFilter,
      defaultValue: 'all',
      onChange: (value) => {
        setTypeFilter(value)
        resetPage()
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
      onChange: (value) => {
        setPublicationFilter(value)
        resetPage()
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
      onChange: (value) => {
        setLevelFilter(value as MaterialLevel & 'all')
        resetPage()
      },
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
      onChange: (value) => {
        setSortOrder(value)
        resetPage()
      },
      options: [
        { label: 'Najnowsze', value: 'newest' },
        { label: 'Najstarsze', value: 'oldest' },
        { label: 'Nazwa A–Z', value: 'name-asc' },
        { label: 'Nazwa Z–A', value: 'name-desc' },
      ],
    },
  ]

  const clearFilters = () => {
    setSearchValue('')
    setTypeFilter('all')
    setPublicationFilter('all')
    setLevelFilter('all')
    setSortOrder('newest')
    resetPage()
  }

  const handleUpdate = (material: MaterialFile) => {
    void navigate({
      to: '/material/$id/update',
      params: {
        id: String(material.id),
      },
    })
  }

  const openMaterialFile = (material: MaterialFile) => {
    window.open(
      new URL(material.file_url, getApiUrl()).href,
      '_blank',
      'noopener,noreferrer',
    )
  }

  const closeDeleteModal = () => {
    if (!deletion.isPending) {
      setSelectedMaterial(null)
    }
  }

  const closeToggleModal = () => {
    if (!toggleMutation.isPending) {
      setToggleMaterial(null)
    }
  }

  const handleDelete = () => {
    if (!selectedMaterial || deletion.isPending) return

    deletion.mutate(selectedMaterial.id)
  }

  const handleToggle = () => {
    if (!toggleMaterial || toggleMutation.isPending) return

    toggleMutation.mutate(toggleMaterial)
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
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2.5,
          width: '100%',
        }}
      >
        <PageToolbar
          action={
           <ButtonLink
              to='/articles/create'
              variant="contained"
              size="large"
              startIcon={<Add />}
              sx={{ ...primaryActionSx, maxWidth: 'fit-content', alignSelf: 'center' }}
            >
              Dodaj materiał
            </ButtonLink>
          }
        >
          <SearchField
            value={searchValue}
            onChange={(value) => {
              setSearchValue(value)
              resetPage()
            }}
            placeholder="Szukaj po nazwie lub opisie..."
          />
        </PageToolbar>

        <FiltersPanel
          filters={filters}
          onClear={clearFilters}
          resultCount={sortedMaterials.length}
        />

        <ListSection
          heading="Lista materiałów"
          pagination={pagination}
          emptyTitle={
            allMaterials.length === 0
              ? 'Brak materiałów'
              : 'Brak wyników'
          }
        >
          {visibleItems.map((material) => {
            const levels = material.levels?.length
              ? material.levels.map(
                  (level) => levelLabels[level] ?? level,
                )
              : ['Brak poziomu']

            return (
              <ItemCard
                key={material.id}
                title={material.title}
                description={`${normalizeDescription(
                  material.description,
                )} • Utworzono: ${formatCreatedAt(
                  material.created_at,
                )}`}
                chips={
                  <>
                    <Chip
                      size="small"
                      label={
                        typeLabels[material.type] ??
                        material.type.toUpperCase()
                      }
                      variant="outlined"
                    />

                    {levels.map((level) => (
                      <Chip
                        key={level}
                        size="small"
                        label={level}
                        variant="outlined"
                      />
                    ))}

                    <StatusChip
                      label={
                        material.is_published 
                          ? 'Opublikowany'
                          : 'Nieopublikowany'
                      }

                      color={
                        material.is_published
                          ? 'success.main'
                          : undefined
                      }
                    />
                  </>
                }
                actions={
                  <>
                    <Tooltip title="Otwórz plik">
                      <span>
                        <IconButton
                          size="small"
                          disabled={isPending}
                          onClick={() =>
                            openMaterialFile(material)
                          }
                        >
                          <OpenInNewIcon color="primary" />
                        </IconButton>
                      </span>
                    </Tooltip>

                    <ItemActions
                      isPublished={material.is_published}
                      disabled={isPending}
                      onTogglePublication={() =>
                        setToggleMaterial(material)
                      }
                      onEdit={() => handleUpdate(material)}
                      onDelete={() =>
                        setSelectedMaterial(material)
                      }
                    />
                  </>
                }
              />
            )
          })}
        </ListSection>
      </Box>

      <MaterialTogglePublicationStatusModal
        open={toggleMaterial !== null}
        materialName={toggleMaterial?.title ?? ''}
        isPublished={toggleMaterial?.is_published ?? false}
        loading={toggleMutation.isPending}
        onCancel={closeToggleModal}
        onToggle={handleToggle}
      />

      <BaseModal
        open={selectedMaterial !== null}
        handleClose={
          deletion.isPending ? undefined : closeDeleteModal
        }
        headerText="Usuń materiał"
        bodyText={`Czy na pewno chcesz usunąć materiał „${
          selectedMaterial?.title ?? ''
        }”? Plik również zostanie usunięty.`}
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
            onClick={handleDelete}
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
