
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

import {
  deleteEducationQuiz,
  fetchEducationQuizzes,
  educationQuizzesQueryKey,
  updateEducationQuizPublicationStatus,
  type EducationQuiz,
  type QuizLevel,
} from '../../api/quiz/educationQuiz'

import FiltersPanel, {
  type FilterSelect,
} from '../../Components/Filters/FiltersPanel'

import CustomAlert from '../../Components/Alerts/CustomAlert'
import { useAlert } from '../../Components/Alerts/useAlert'
import BaseModal from '../../Components/Modal/BaseModal'

import MaterialTogglePublicationStatusModal from '../Material/MaterialTogglePublicationStatusModal/MaterialTogglePublicationStatusModal'

const levelLabels: Record<string, string> = {
  beginner: 'Początkujący',
  advanced: 'Zaawansowany',
}

const PAGE_SIZE = 5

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
  const [page, setPage] = useState(1)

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
    setLevel('all')
    setPublication('all')
    setSort('az')
    setPage(1)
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
            placeholder="Szukaj po tytule lub opisie quizu..."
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
            onClick={() => navigate({ to: '/quiz/create' })}
            sx={{
              height: 48,
              px: 2.5,
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 650,
              whiteSpace: 'nowrap',
            }}
          >
            Dodaj quiz
          </Button>
        </Box>

        {/* FILTRY */}
        <FiltersPanel
          filters={filters}
          onClear={clearFilters}
          resultCount={filteredRows.length}
        />

        {/* LISTA QUIZÓW */}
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
              Lista quizów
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
            {quizzes.isPending ? (
              <Box sx={{ py: 5, textAlign: 'center' }}>
                <Typography color="text.secondary">
                  Ładowanie quizów...
                </Typography>
              </Box>
            ) : visibleRows.length === 0 ? (
              <Box sx={{ py: 5, textAlign: 'center' }}>
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 600,
                    color: 'text.secondary',
                  }}
                >
                  Nie znaleziono żadnych quizów.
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
              visibleRows.map((quiz) => (
                <Paper
                  key={quiz.id}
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
                    {/* INFORMACJE O QUIZIE */}
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontWeight: 750,
                          color: 'text.primary',
                          overflowWrap: 'anywhere',
                          mb: 0.75,
                        }}
                      >
                        {quiz.title}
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
                        {getCleanContent(quiz.description)}
                      </Typography>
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
                      <Tooltip
                        title={
                          quiz.is_published
                            ? 'Wycofaj publikację'
                            : 'Opublikuj quiz'
                        }
                      >
                        <span>
                          <IconButton
                            size="medium"
                            disabled={isPending}
                            onClick={() => setToggleQuiz(quiz)}
                            sx={{
                              color: quiz.is_published
                                ? 'success.main'
                                : 'text.secondary',
                            }}
                          >
                            {quiz.is_published ? (
                              <VisibilityIcon fontSize="medium" />
                            ) : (
                              <VisibilityOffIcon fontSize="medium" />
                            )}
                          </IconButton>
                        </span>
                      </Tooltip>

                      <Tooltip title="Edytuj quiz">
                        <span>
                          <IconButton
                            size="medium"
                            disabled={isPending}
                            onClick={() =>
                              navigate({
                                to: '/quiz/$id/update',
                                params: { id: String(quiz.id) },
                              })
                            }
                            sx={{ color: 'primary.main' }}
                          >
                            <EditIcon fontSize="medium" />
                          </IconButton>
                        </span>
                      </Tooltip>

                      <Tooltip title="Usuń quiz">
                        <span>
                          <IconButton
                            size="medium"
                            disabled={isPending}
                            onClick={() => setSelectedQuiz(quiz)}
                            sx={{ color: 'error.main' }}
                          >
                            <DeleteIcon fontSize="medium" />
                          </IconButton>
                        </span>
                      </Tooltip>
                    </Box>
                  </Box>

                  <Divider sx={{ my: 1.5, borderColor: 'divider' }} />

                  {/* POZIOMY I PUBLIKACJA */}
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 1,
                    }}
                  >
                    {quiz.levels?.map((item) => (
                      <Chip
                        key={item}
                        size="small"
                        label={levelLabels[item] ?? item}
                        variant="outlined"
                        sx={{
                          fontWeight: 700,
                          bgcolor: 'transparent',
                          color: 'secondary.main',
                          borderColor: 'secondary.main',
                        }}
                      />
                    ))}

                    <Chip
                      size="small"
                      label={
                        quiz.is_published
                          ? 'Opublikowany'
                          : 'Nieopublikowany'
                      }
                      variant="outlined"
                      sx={{
                        fontWeight: 600,
                        bgcolor: 'transparent',
                        color: quiz.is_published
                          ? 'success.main'
                          : 'text.secondary',
                        borderColor: quiz.is_published
                          ? 'success.main'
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

      {/* MODAL PUBLIKACJI */}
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

      {/* MODAL USUWANIA */}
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
