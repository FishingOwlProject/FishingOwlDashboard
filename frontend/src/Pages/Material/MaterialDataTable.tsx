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
  Stack,
} from '@mui/material'

import {
  GridActionsCellItem,
  type GridColDef,
} from '@mui/x-data-grid'

import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import VisibilityIcon from '@mui/icons-material/Visibility'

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
import DataTable from '../../Components/DataTable/DataTable'
import BaseModal from '../../Components/Modal/BaseModal'

import MaterialTogglePublicationStatusModal from './MaterialTogglePublicationStatusModal/MaterialTogglePublicationStatusModal'

const typeLabels: Record<string, string> = {
  pdf: 'PDF',
  video: 'MP4',
}

const levelLabels: Record<string, string> = {
  beginner: 'Początkujący',
  advanced: 'Zaawansowany',
}

const paginationModel = {
  page: 0,
  pageSize: 5,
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
        showSuccess(
          'Materiał został usunięty.',
        )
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

  const columns: GridColDef<MaterialFile>[] = [
    {
      field: 'title',
      headerName: 'Tytuł',
      minWidth: 180,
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
      field: 'type',
      headerName: 'Typ',
      minWidth: 90,
      valueFormatter: (value: string) =>
        typeLabels[value] ?? value,
    },

    {
      field: 'levels',
      headerName: 'Poziom',
      minWidth: 150,
      valueGetter: (value: string[] | undefined) =>
        value?.length
          ? value
              .map(
                (level) =>
                  levelLabels[level] ?? level,
              )
              .join(', ')
          : 'Brak',
    },

    {
      field: 'description',
      headerName: 'Opis',
      minWidth: 200,
      flex: 2,
      valueGetter: (value: string) =>
        value
          ?.replace(/\\+r\\+n|\\+n|\r?\n/g, ' ')
          .replace(/\s+/g, ' ')
          .trim() || 'Brak',
    },

    {
      field: 'actions',
      headerName: 'Akcje',
      type: 'actions',
      width: 190,

      getActions: ({ row }) => [
        <GridActionsCellItem
          key="toggle"
          icon={
            <VisibilityIcon
              sx={{
                color: row.is_published
                  ? 'success.main'
                  : 'text.secondary',
              }}
            />
          }
          label="Zmień status publikacji"
          disabled={isPending}
          onClick={() => setToggleMaterial(row)}
        />,

        <GridActionsCellItem
          key="edit"
          icon={
            <EditIcon
              sx={{ color: 'primary.main' }}
            />
          }
          label="Edytuj"
          disabled={isPending}
          onClick={() => {
            void navigate({
              to: '/material/$id/update',
              params: {
                id: String(row.id),
              },
            })
          }}
        />,

        <GridActionsCellItem
          key="open"
          icon={
            <OpenInNewIcon
              sx={{ color: 'primary.main' }}
            />
          }
          label="Otwórz plik"
          disabled={isPending}
          onClick={() =>
            window.open(
              new URL(
                row.file_url,
                getApiUrl(),
              ).href,
              '_blank',
              'noopener,noreferrer',
            )
          }
        />,

        <GridActionsCellItem
          key="delete"
          icon={
            <DeleteIcon
              sx={{ color: 'error.main' }}
            />
          }
          label="Usuń"
          disabled={isPending}
          onClick={() =>
            setSelectedMaterial(row)
          }
        />,
      ],
    },
  ]

  if (materials.isError) {
    return (
      <Alert severity="error">
        Nie udało się pobrać listy materiałów.
      </Alert>
    )
  }

  return (
    <>
      <DataTable
        rows={materials.data ?? []}
        columns={columns}
        loading={materials.isPending}
        paginationModel={paginationModel}
        pageSizeOptions={[5, 10]}
        disableRowSelectionOnClick
        sx={{ border: 0 }}
      />

      <MaterialTogglePublicationStatusModal
        open={toggleMaterial !== null}
        materialName={toggleMaterial?.title ?? ''}
        isPublished={
          toggleMaterial?.is_published ?? false
        }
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