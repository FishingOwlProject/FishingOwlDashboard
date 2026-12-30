import { useMemo, useState } from 'react'

import { Alert, Button, Chip } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'

import CustomAlert from '../../../Components/Alerts/CustomAlert'
import ItemActions from '../../../Components/Page/ItemActions'
import ItemCard from '../../../Components/Page/ItemCard'
import ListSection from '../../../Components/Page/ListSection'
import PageToolbar from '../../../Components/Page/PageToolbar'
import SearchField from '../../../Components/Page/SearchField'
import StatusChip from '../../../Components/Page/StatusChip'
import { primaryActionSx } from '../../../Components/Page/styles'
import { usePagination } from '../../../Components/Page/usePagination'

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

  const { visibleItems, ...pagination } = usePagination(filteredRows)

  const resetPage = () => pagination.setPage(1)

  const clearFilters = () => {
    setSearch('')
    setLanguage('all')
    setPublication('all')
    setParent('all')
    setSort('az')
    resetPage()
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
      <PageToolbar
        action={
          <Button
            variant="contained"
            size="large"
            startIcon={<AddIcon />}
            onClick={onCreate}
            sx={primaryActionSx}
          >
            Dodaj {type === 'method' ? 'metodę' : 'podmetodę'}
          </Button>
        }
      >
        <SearchField
          value={search}
          placeholder="Szukaj po nazwie lub treści..."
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
        heading={type === 'method' ? 'Lista metod połowu' : 'Lista podmetod połowu'}
        emptyTitle="Nie znaleziono żadnych wpisów."
        isLoading={isLoading}
        pagination={pagination}
      >
        {visibleItems.map((row) => (
          <ItemCard
            key={`${row.id}-${row.language}`}
            title={row.title}
            description={getCleanContent(row.content)}
            actions={
              <ItemActions
                isPublished={row.isPublished}
                disabled={isPending}
                onTogglePublication={() => setToggleItem(row)}
                onEdit={onEdit ? () => onEdit(row.id) : undefined}
                onDelete={() => setDeleteItem(row)}
              />
            }
            chips={
              <>
                <Chip
                  size="small"
                  variant="outlined"
                  label={row.language.toUpperCase()}
                  sx={{ fontWeight: 700, color: 'secondary.main', borderColor: 'secondary.main' }}
                />
                <StatusChip
                  label={row.isPublished ? 'Opublikowane' : 'Nieopublikowane'}
                  color={row.isPublished ? 'success.main' : undefined}
                />
                {type === 'technique' && (
                  <StatusChip label={`${parentColumnName ?? 'Metoda'}: ${row.parentName ?? 'Brak'}`} />
                )}
              </>
            }
          />
        ))}
      </ListSection>

      <FishingDeleteModal
        open={deleteItem !== null}
        type={type}
        title={deleteItem?.title ?? ''}
        loading={deleteMutation.isPending}
        onCancel={() => setDeleteItem(null)}
        onDelete={handleDelete}
      />

  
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
