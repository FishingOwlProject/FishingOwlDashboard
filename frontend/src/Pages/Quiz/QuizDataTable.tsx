
import { useState } from 'react'

import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'

import { useNavigate } from '@tanstack/react-router'

import {
  Alert,
  Button,
  IconButton,
  Stack,
  Tooltip,
} from '@mui/material'

import {
  GridActionsCellItem,
  type GridColDef,
} from '@mui/x-data-grid'

import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityIcon from '@mui/icons-material/Visibility'

import {
  deleteEducationQuiz,
  fetchEducationQuizzes,
  educationQuizzesQueryKey,
  updateEducationQuizPublicationStatus,
  type EducationQuiz,
} from '../../api/quiz/educationQuiz'

import CustomAlert from '../../Components/Alerts/CustomAlert'
import { useAlert } from '../../Components/Alerts/useAlert'
import DataTable from '../../Components/DataTable/DataTable'
import BaseModal from '../../Components/Modal/BaseModal'

import MaterialTogglePublicationStatusModal from '../Material/MaterialTogglePublicationStatusModal/MaterialTogglePublicationStatusModal'

const levelLabels: Record<string, string> = {
  beginner: 'Początkujący',
  advanced: 'Zaawansowany',
}

const paginationModel = {
  page: 0,
  pageSize: 5,
}

export default function QuizDataTable() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { alert, showSuccess, showError } = useAlert()

  const [selectedQuiz, setSelectedQuiz] =
    useState<EducationQuiz | null>(null)

  const [toggleQuiz, setToggleQuiz] =
    useState<EducationQuiz | null>(null)

  const quizzes = useQuery({
    queryKey: educationQuizzesQueryKey,
    queryFn: fetchEducationQuizzes,
  })

  // Usuwanie quizu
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

  // Zmiana statusu publikacji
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

  const columns: GridColDef<EducationQuiz>[] = [
    {
      field: 'title',
      headerName: 'Tytuł',
      minWidth: 200,
      flex: 1,
    },
    {
      field: 'is_published',
      headerName: 'Publikacja',
      minWidth: 110,
      valueGetter: (value: boolean) =>
        value ? 'Tak' : 'Nie',
    },
    {
      field: 'levels',
      headerName: 'Poziom',
      minWidth: 150,
      valueGetter: (value: string[] | undefined) =>
        value?.length
          ? value
              .map((level) => levelLabels[level] ?? level)
              .join(', ')
          : 'Brak',
    },
    {
      field: 'description',
      headerName: 'Opis',
      minWidth: 250,
      flex: 2,
      valueGetter: (value: string) =>
        value
          ?.replace(/\r?\n/g, ' ')
          .replace(/\s+/g, ' ')
          .trim() || 'Brak',
    },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Akcje',
      width: 140,
      sortable: false,
      filterable: false,
      getActions: (params) => [
        <GridActionsCellItem
          key="publication"
          icon={
            <VisibilityIcon
              color={
                params.row.is_published
                  ? 'success'
                  : 'disabled'
              }
            />
          }
          label={
            params.row.is_published
              ? 'Wycofaj publikację'
              : 'Opublikuj quiz'
          }
          onClick={() => setToggleQuiz(params.row)}
          disabled={isPending}
          showInMenu={false}
        />,

        <GridActionsCellItem
          key="edit"
          icon={<EditIcon color="primary"/>}
          label="Edytuj quiz"
          onClick={() =>
            navigate({
              to: '/quiz/$id/update',
              params: { id: String(params.row.id) },
            })
          }
          showInMenu={false}
        />,

        <GridActionsCellItem
          key="delete"
          icon={<DeleteIcon color="error" />}
          label="Usuń quiz"
          onClick={() => setSelectedQuiz(params.row)}
          disabled={isPending}
          showInMenu={false}
        />,
      ],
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
      <DataTable
        rows={quizzes.data ?? []}
        columns={columns}
        loading={quizzes.isPending}
        paginationModel={paginationModel}
        pageSizeOptions={[5, 10]}
        disableRowSelectionOnClick
        sx={{ border: 0 }}
      />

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
          <Stack
            direction="row"
            spacing={2}
            sx={{ justifyContent: 'flex-end' }}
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
        </Stack>
      </BaseModal>

      <CustomAlert {...alert} />
    </>
  )
}
