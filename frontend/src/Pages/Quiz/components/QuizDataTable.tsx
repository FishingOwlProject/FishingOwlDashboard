
import { useMemo, useState } from 'react'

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
} from '@mui/material'

import AddIcon from '@mui/icons-material/Add'

import {
  deleteEducationQuiz,
  fetchEducationQuizzes,
  educationQuizzesQueryKey,
  updateEducationQuizPublicationStatus,
  type EducationQuiz,
  type QuizLevel,
} from '../../../api/quiz/educationQuiz'

import FiltersPanel, {
  type FilterSelect,
} from '../../../Components/Filters/FiltersPanel'

import CustomAlert from '../../../Components/Alerts/CustomAlert'
import { useAlert } from '../../../Components/Alerts/useAlert'
import BaseModal from '../../../Components/Modal/BaseModal'

import MaterialTogglePublicationStatusModal from '../../Material/MaterialTogglePublicationStatusModal/MaterialTogglePublicationStatusModal'
import { ButtonLink } from '../../../Components/Links/ButtonLink'
import { primaryActionSx } from '../../../Components/Page/styles'
import ListSection from '../../../Components/Page/ListSection'
import ItemCard from '../../../Components/Page/ItemCard'
import ItemActions from '../../../Components/Page/ItemActions'
import { usePagination } from '../../../Components/Page/usePagination'
import PageToolbar from '../../../Components/Page/PageToolbar'
import SearchField from '../../../Components/Page/SearchField'
import StatusChip from '../../../Components/Page/StatusChip'

const levelLabels: Record<string, string> = {
  beginner: 'Początkujący',
  advanced: 'Zaawansowany',
}

const getCleanContent = (content?: string) => {
  return (
    content
      ?.replace(/\r?\n/g, ' ')
      .replace(/\s+/g, ' ')
      .trim() || 'Brak opisu.'
  )
}

export default function QuizDataTable() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { alert, showSuccess, showError } = useAlert()

  const [selectedQuiz, setSelectedQuiz] =
    useState<EducationQuiz | null>(null)

  const [toggleQuiz, setToggleQuiz] =
    useState<EducationQuiz | null>(null)

  const [search, setSearch] = useState('')
  const [level, setLevel] = useState<'all' | QuizLevel>('all')
  const [publication, setPublication] = useState('all')
  const [sort, setSort] = useState('az')

  const quizzes = useQuery({
    queryKey: educationQuizzesQueryKey,
    queryFn: fetchEducationQuizzes,
  })

  const deletion = useMutation({
    mutationFn: (quiz: EducationQuiz) =>
      deleteEducationQuiz(quiz.id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: educationQuizzesQueryKey,
      })

      setSelectedQuiz(null)
      showSuccess('Quiz został usunięty.')
    },

    onError: (error: Error) => {
      showError(error.message)
    },
  })

  const toggleMutation = useMutation({
    mutationFn: ({
      quiz,
      isPublished,
    }: {
      quiz: EducationQuiz
      isPublished: boolean
    }) =>
      updateEducationQuizPublicationStatus(
        quiz.id,
        isPublished,
      ),

    onSuccess: async (result) => {
      await queryClient.invalidateQueries({
        queryKey: educationQuizzesQueryKey,
      })

      await queryClient.invalidateQueries({
        queryKey: ['quiz-editor', result.id],
      })

      setToggleQuiz(null)

      showSuccess(
        result.is_published
          ? 'Quiz został opublikowany.'
          : 'Publikacja quizu została wycofana.',
      )
    },

    onError: (error: Error) => {
      showError(error.message)
    },
  })

  const isPending =
    deletion.isPending || toggleMutation.isPending

  const rows = quizzes.data ?? []

  const filteredRows = useMemo(() => {
    let result = [...rows]

    const normalizedSearch = search
      .trim()
      .toLocaleLowerCase('pl')

    if (normalizedSearch) {
      result = result.filter((quiz) => {
        const title =
          quiz.title?.toLocaleLowerCase('pl') ?? ''

        const description = getCleanContent(quiz.description)
          .toLocaleLowerCase('pl')

        return (
          title.includes(normalizedSearch) ||
          description.includes(normalizedSearch)
        )
      })
    }

    if (level !== 'all') {
      result = result.filter((quiz) =>
        quiz.levels?.includes(level),
      )
    }

    if (publication !== 'all') {
      result = result.filter((quiz) =>
        publication === 'published'
          ? quiz.is_published
          : !quiz.is_published,
      )
    }

    result.sort((a, b) => {
      switch (sort) {
        case 'za':
          return b.title.localeCompare(a.title, 'pl')

        case 'newest':
          return Number(b.id) - Number(a.id)

        case 'oldest':
          return Number(a.id) - Number(b.id)

        case 'az':
        default:
          return a.title.localeCompare(b.title, 'pl')
      }
    })

    return result
  }, [rows, search, level, publication, sort])

  const clearFilters = () => {
    setSearch('')
    setLevel('all')
    setPublication('all')
    setSort('az')
    resetPage()
  }

  const filters: FilterSelect[] = [
    {
      key: 'level',
      label: 'Poziom',
      value: level,
      defaultValue: 'all',
      options: [
        { label: 'Wszystkie poziomy', value: 'all' },
        { label: 'Początkujący', value: 'beginner' },
        { label: 'Zaawansowany', value: 'advanced' },
      ],
      onChange: (value) => {
        setLevel(value as 'all' | QuizLevel)
        resetPage()
      }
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

  const {
    visibleItems,
    ...pagination
  } = usePagination(filteredRows)

  const resetPage = () => pagination.setPage(1)

  const handleEdit = (quiz: EducationQuiz) => {
    navigate({
      to: '/quiz/$id/update',
      params: {
        id: String(quiz.id),
      },
    })
  }

  const handleOpenDeleteModal = (quiz: EducationQuiz) => {
    setSelectedQuiz(quiz)
  }

  const handleOpenToggleModal = (quiz: EducationQuiz) => {
    setToggleQuiz(quiz)
  }
  

  if (quizzes.isError) {
    return (
      <Alert severity="error">
        Nie udało się pobrać listy quizów.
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
       <PageToolbar
          action={
            <ButtonLink
              to="/quiz/create"
              variant="contained"
              size="large"
              startIcon={<AddIcon />}
              sx={primaryActionSx}
            >
              Dodaj quiz
            </ButtonLink>
          }
        >
          <SearchField
            value={search}
            placeholder="Szukaj po tytule lub opisie quizu..."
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
          heading="Lista quizów"
          emptyTitle="Nie znaleziono żadnych quizów."
          pagination={pagination}
        >
          {visibleItems.map((quiz) => (
            <ItemCard
              key={quiz.id}
              title={quiz.title}
              description={getCleanContent(quiz.description)}
              actions={
                <ItemActions
                  isPublished={quiz.is_published}
                  disabled={isPending}
                  onTogglePublication={() =>
                    handleOpenToggleModal(quiz)
                  }
                  onEdit={() => handleEdit(quiz)}
                  onDelete={() =>
                    handleOpenDeleteModal(quiz)
                  }
                />
              }
              chips={
                <>
                  {quiz.levels?.map((item) => (
                    <Chip
                      key={item}
                      size="small"
                      variant="outlined"
                      label={levelLabels[item] ?? item}
                      sx={{
                        fontWeight: 700,
                        color: 'secondary.main',
                        borderColor: 'secondary.main',
                      }}
                    />
                  ))}

                  <StatusChip
                    label={
                      quiz.is_published
                        ? 'Opublikowane'
                        : 'Nieopublikowane'
                    }
                    color={
                      quiz.is_published
                        ? 'success.main'
                        : undefined
                    }
                  />
                </>
              }
            />
          ))}
        </ListSection>
      </Box>

      <MaterialTogglePublicationStatusModal
        open={Boolean(toggleQuiz)}
        materialName={toggleQuiz?.title ?? ''}
        isPublished={toggleQuiz?.is_published ?? false}
        loading={toggleMutation.isPending}
        onCancel={() => setToggleQuiz(null)}
        onToggle={() => {
          if (!toggleQuiz) return

          toggleMutation.mutate({
            quiz: toggleQuiz,
            isPublished: !toggleQuiz.is_published,
          })
        }}
      />

      <BaseModal
        open={Boolean(selectedQuiz)}
        handleClose={() => {
          if (!deletion.isPending) {
            setSelectedQuiz(null)
          }
        }}
        headerText="Usuń quiz"
        bodyText={`Czy na pewno chcesz usunąć quiz "${selectedQuiz?.title ?? ''}"? Tej operacji nie można cofnąć.`}
        variant="error"
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 2,
          }}
        >
          <Button
            variant="outlined"
            onClick={() => setSelectedQuiz(null)}
            disabled={deletion.isPending}
          >
            Anuluj
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={() => {
              if (selectedQuiz) {
                deletion.mutate(selectedQuiz)
              }
            }}
            disabled={deletion.isPending}
          >
            Usuń quiz
          </Button>
        </Box>
      </BaseModal>

      <CustomAlert {...alert} />
    </>
  )
}
