import { useMemo, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'

import {
  Alert,
  Box,
  Chip,
  CircularProgress,
} from '@mui/material'

import { ButtonLink } from '../../../Components/Links/ButtonLink'
import CustomAlert from '../../../Components/Alerts/CustomAlert'
import FiltersPanel, {
  type FilterSelect,
} from '../../../Components/Filters/FiltersPanel'

import PageToolbar from '../../../Components/Page/PageToolbar'
import SearchField from '../../../Components/Page/SearchField'
import ListSection from '../../../Components/Page/ListSection'
import ItemCard from '../../../Components/Page/ItemCard'
import ItemActions from '../../../Components/Page/ItemActions'
import StatusChip from '../../../Components/Page/StatusChip'
import { usePagination } from '../../../Components/Page/usePagination'

import type { WaterEtiquette } from '../../../api/waterEtiquette/waterEtiquetteSchema'

import { useFetchWaterEtiquette } from './useFetchWaterEtiquette'
import { useDeleteWaterEtiquetteTip } from './useDeleteWaterEtiquetteTip'
import { useToggleWaterEtiquetteTipPublicationStatus } from './useToggleWaterEtiquetteTipPublicationStatus'

import WaterEtiquetteDeleteModal from '../WaterEtiquetteDeleteModal/WaterEtiquetteDeleteModal'
import WaterEtiquetteTogglePublicationStatusModal from '../WaterEtiquetteTogglePublicationStatusModal/WaterEtiquetteTogglePublicationStatusModal'
import { primaryActionSx } from '../../../Components/Page/styles'
import { Add } from '@mui/icons-material'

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

export default function WaterEtiquetteDataList() {
  const navigate = useNavigate()

  const { data, isLoading, isError } = useFetchWaterEtiquette()

  const [deleteWaterEtiquette, setDeleteWaterEtiquette] =
    useState<WaterEtiquette | null>(null)

  const [toggleWaterEtiquette, setToggleWaterEtiquette] =
    useState<WaterEtiquette | null>(null)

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

  const handleUpdate = (id: number) => {
    void navigate({
      to: '/waterEtiquette/$id/update',
      params: {
        id: String(id),
      },
    })
  }

  const handleOpenDeleteModal = (item: WaterEtiquette) => {
    setDeleteWaterEtiquette(item)
  }

  const handleOpenToggleModal = (item: WaterEtiquette) => {
    setToggleWaterEtiquette(item)
  }

  const closeDeleteModal = () => {
    if (!deleteMutation.isPending) {
      setDeleteWaterEtiquette(null)
    }
  }

  const closeToggleModal = () => {
    if (!toggleMutation.isPending) {
      setToggleWaterEtiquette(null)
    }
  }

  const handleDelete = () => {
    if (!deleteWaterEtiquette || deleteMutation.isPending) {
      return
    }

    deleteMutation.mutate(deleteWaterEtiquette.id, {
      onSuccess: () => {
        setDeleteWaterEtiquette(null)
      },
    })
  }

  const handleToggle = () => {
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

  const resetPage = () => {
    pagination.setPage(1)
  }

  const filters: FilterSelect[] = [
    {
      key: 'language',
      label: 'Język',
      value: languageFilter,
      defaultValue: 'all',
      onChange: (value) => {
        setLanguageFilter(value)
        resetPage()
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
        resetPage()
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
        resetPage()
      },
      options: [
        { label: 'Najnowsze', value: 'newest' },
        { label: 'Nazwa A–Z', value: 'name-asc' },
        { label: 'Nazwa Z–A', value: 'name-desc' },
      ],
    },
  ]

  const clearFilters = () => {
    setSearchValue('')
    setLanguageFilter('all')
    setPublicationFilter('all')
    setSortOrder('newest')
    resetPage()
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

  const { visibleItems, ...pagination } = usePagination(sortedItems)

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
        <PageToolbar
          action={
            <ButtonLink
              to='/articles/create'
              variant="contained"
              size="large"
              startIcon={<Add />}
              sx={{ ...primaryActionSx, maxWidth: 'fit-content', alignSelf: 'center' }}
            >
              Dodaj poradę
            </ButtonLink>
          }
        >
          <SearchField
            value={searchValue}
            onChange={(value) => {
              setSearchValue(value)
              resetPage()
            }}
            placeholder="Szukaj po tytule lub opisie..."
          />
        </PageToolbar>

        <FiltersPanel
          filters={filters}
          onClear={clearFilters}
          resultCount={sortedItems.length}
        />

        <ListSection
          heading='Lista porad'
          pagination={pagination}
          emptyTitle={
            allItems.length === 0
              ? 'Brak porad'
              : 'Brak wyników'
          }
        >
          {visibleItems.map((item) => (
            <ItemCard
              key={`${item.id}-${item.language}`}
              title={item.title}
              description={normalizeDescription(item.description)}
              chips={
                <>
                  <Chip
                    label={languageLabels[item.language] ?? item.language.toUpperCase()}
                    size="small"
                    variant="outlined"
                      sx={{
                        fontWeight: 700,
                        color: 'secondary.main',
                        borderColor: 'secondary.main',
                      }}
                  />

                  <StatusChip
                    label={
                      item.isPublished
                        ? 'Opublikowany'
                        : 'Nieopublikowany'
                    }
                    color={
                      item.isPublished
                        ? 'success.main'
                        : undefined
                    }
                  />
                </>
              }
              actions={
                <ItemActions
                  isPublished={item.isPublished}
                  disabled={isPending}
                  onTogglePublication={() =>
                    handleOpenToggleModal(item)
                  }
                  onEdit={() => handleUpdate(item.id)}
                  onDelete={() => handleOpenDeleteModal(item)}
                />
              }
            />
          ))}
        </ListSection>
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