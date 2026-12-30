import { useMemo, useState } from 'react'

import { Button, Chip } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'

import { useNavigate } from '@tanstack/react-router'

import { useFetchFish } from '../../../../hooks/useFetchFish'

import FiltersPanel, {
  type FilterSelect,
} from '../../../../Components/Filters/FiltersPanel'
import ItemActions from '../../../../Components/Page/ItemActions'
import ItemCard from '../../../../Components/Page/ItemCard'
import ListSection from '../../../../Components/Page/ListSection'
import PageToolbar from '../../../../Components/Page/PageToolbar'
import SearchField from '../../../../Components/Page/SearchField'
import StatusChip from '../../../../Components/Page/StatusChip'
import { primaryActionSx } from '../../../../Components/Page/styles'
import { usePagination } from '../../../../Components/Page/usePagination'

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

  const { visibleItems, ...pagination } = usePagination(filteredRows)

  const resetPage = () => pagination.setPage(1)

  const clearFilters = () => {
    setSearch('')
    setLanguage('all')
    setPublication('all')
    setFamily('all')
    setInvasive('all')
    setSort('az')
    resetPage()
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
      <PageToolbar
        action={
          <Button
            variant="contained"
            size="large"
            startIcon={<AddIcon />}
            onClick={() => navigate({ to: '/fish/create' })}
            sx={primaryActionSx}
          >
            Dodaj rybę
          </Button>
        }
      >
        <SearchField
          value={search}
          placeholder="Szukaj po nazwach lub opisie..."
          onChange={(value) => {
            setSearch(value)
            resetPage()
          }}
        />
      </PageToolbar>

      <FiltersPanel
        filters={filters}
        onClear={clearFilters}
        resultCount={filteredRows.length}
      />

      <ListSection
        heading="Lista ryb"
        emptyTitle="Nie znaleziono żadnych ryb."
        pagination={pagination}
      >
        {visibleItems.map((fish) => (
          <ItemCard
            key={`${fish.id}-${fish.language}`}
            title={fish.name}
            subtitle={fish.latinName || 'Brak nazwy łacińskiej'}
            description={getCleanContent(fish.description)}
            meta={fish.family ? `Rodzina: ${fish.family}` : undefined}
            actions={
              <ItemActions
                isPublished={fish.isPublished}
                disabled={isPending}
                onTogglePublication={() =>
                  handleOpenToggleModal({ id: fish.id, name: fish.name, language: fish.language })
                }
                onEdit={() => handleEdit(fish)}
                onDelete={() =>
                  handleOpenDeleteModal({ id: fish.id, name: fish.name, language: fish.language })
                }
              />
            }
            chips={
              <>
                <Chip
                  size="small"
                  variant="outlined"
                  label={fish.language.toUpperCase()}
                  sx={{ fontWeight: 700, color: 'secondary.main', borderColor: 'secondary.main' }}
                />
                <StatusChip
                  label={fish.isPublished ? 'Opublikowane' : 'Nieopublikowane'}
                  color={fish.isPublished ? 'success.main' : undefined}
                />
                <StatusChip
                  label={fish.isInvasive ? 'Gatunek inwazyjny' : 'Nieinwazyjny'}
                  color={fish.isInvasive ? 'warning.main' : undefined}
                />
              </>
            }
          />
        ))}
      </ListSection>

      <FishDeleteModal
        open={activeModal === 'delete'}
        fishName={selectedFish?.name ?? ''}
        loading={deleteMutation.isPending}
        onCancel={handleCancelDeleteFish}
        onDelete={handleDeleteFish}
      />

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
