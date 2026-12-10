import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Alert, Box, Button, Stack } from '@mui/material'
import { GridActionsCellItem, type GridColDef } from '@mui/x-data-grid'
import DeleteIcon from '@mui/icons-material/Delete'
import ImageIcon from '@mui/icons-material/Image'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'

import { getApiUrl } from '../../Api/getApiUrl'
import {
  deleteMaterialFile,
  fetchMaterialFiles,
  materialFilesQueryKey,
  updateMaterialThumbnail,
  type MaterialFile,
} from '../../Api/material/materialFiles'
import CustomAlert from '../../Components/Alerts/CustomAlert'
import { useAlert } from '../../Components/Alerts/useAlert'
import DataTable from '../../Components/DataTable/DataTable'
import BaseModal from '../../Components/Modal/BaseModal'

const typeLabels: Record<string, string> = {
  pdf: 'PDF',
  video: 'Wideo',
  image: 'Zdjęcie',
}

export default function MaterialDataTable() {
  const queryClient = useQueryClient()
  const { alert, showSuccess, showError } = useAlert()
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialFile | null>(null)
  const [thumbnailMaterial, setThumbnailMaterial] = useState<MaterialFile | null>(null)
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null)

  const materials = useQuery({
    queryKey: materialFilesQueryKey,
    queryFn: fetchMaterialFiles,
  })

  function closeDeleteModal() {
    setSelectedMaterial(null)
  }

  function closeThumbnailModal() {
    setThumbnailMaterial(null)
    setThumbnailFile(null)
  }

  const deletion = useMutation({
    mutationFn: deleteMaterialFile,
    onSuccess: async (result) => {
      closeDeleteModal()
      await queryClient.invalidateQueries({ queryKey: materialFilesQueryKey })

      if (result.file_cleanup_failed) {
        showError('Rekord usunięto, ale nie udało się usunąć pliku z dysku.')
      } else {
        showSuccess('Materiał został usunięty.')
      }
    },
    onError: () => {
      showError('Nie udało się usunąć materiału. Spróbuj ponownie.')
    },
  })

  const thumbnailMutation = useMutation({
    mutationFn: ({ id, file }: { id: number; file: File | null }) =>
      updateMaterialThumbnail(id, file),

    onSuccess: async (result, { file }) => {
      closeThumbnailModal()
      await queryClient.invalidateQueries({ queryKey: materialFilesQueryKey })

      if (result.file_cleanup_failed) {
        showError('Zmieniono miniaturę, ale stary plik pozostał na dysku.')
      } else {
        showSuccess(
          file ? 'Miniatura została zapisana.' : 'Miniatura została usunięta.',
        )
      }
    },

    onError: (error) => {
      showError(error.message)
    },
  })

  const columns: GridColDef<MaterialFile>[] = [
    {
      field: 'title',
      headerName: 'Tytuł',
      minWidth: 200,
    },
    {
      field: 'image_url',
      headerName: 'Miniatura',
      minWidth: 110,
      flex: 1,
      sortable: false,
      renderCell: ({ row }) =>
        row.image_url ? (
          <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
            <Box
              component="img"
              src={new URL(row.image_url, getApiUrl()).href}
              alt={`Miniatura: ${row.title}`}
              sx={{ width: 64, height: 36, objectFit: 'cover', borderRadius: 1 }}
            />
          </Box>
        ) : null,
    },
    {
      field: 'type',
      headerName: 'Typ',
      width: 120,
      valueFormatter: (value: string) => typeLabels[value] ?? value,
    },
    {
      field: 'actions',
      headerName: 'Akcje',
      type: 'actions',
      width: 150,
      getActions: ({ row }) => [
        <GridActionsCellItem
          key="open"
          icon={<OpenInNewIcon />}
          label="Otwórz plik"
          onClick={() =>
            window.open(
              new URL(row.file_url, getApiUrl()).href,
              '_blank',
              'noopener,noreferrer',
            )
          }
        />,
        ...(row.type === 'pdf' || row.type === 'video'
          ? [
              <GridActionsCellItem
                key="thumbnail"
                icon={<ImageIcon />}
                label="Zarządzaj miniaturą"
                disabled={thumbnailMutation.isPending}
                onClick={() => {
                  setThumbnailFile(null)
                  setThumbnailMaterial(row)
                }}
              />,
            ]
          : []),
        <GridActionsCellItem
          key="delete"
          icon={<DeleteIcon sx={{ color: 'error.main' }} />}
          label="Usuń materiał"
          disabled={deletion.isPending}
          onClick={() => setSelectedMaterial(row)}
        />,
      ],
    },
  ]

  return (
    <>
      {materials.isError && (
        <Alert severity="error">Nie udało się pobrać listy materiałów.</Alert>
      )}

      <DataTable
        rows={materials.data ?? []}
        columns={columns}
        loading={materials.isPending}
        paginationModel={{ page: 0, pageSize: 5 }}
        disableRowSelectionOnClick
      />

      <BaseModal
        open={selectedMaterial !== null}
        handleClose={deletion.isPending ? undefined : closeDeleteModal}
        headerText="Usuń materiał"
        bodyText={`Czy na pewno chcesz usunąć materiał „${selectedMaterial?.title ?? ''}”? Plik również zostanie usunięty.`}
        variant="error"
      >
        <Stack spacing={2} direction="row" sx={{ pt: 3 }}>
          <Button
            variant="contained"
            color="error"
            loading={deletion.isPending}
            disabled={!selectedMaterial}
            onClick={() => {
              if (selectedMaterial && !deletion.isPending) {
                deletion.mutate(selectedMaterial.id)
              }
            }}
          >
            Usuń materiał
          </Button>

          <Button onClick={closeDeleteModal} disabled={deletion.isPending} autoFocus>
            Anuluj
          </Button>
        </Stack>
      </BaseModal>

      <BaseModal
        open={thumbnailMaterial !== null}
        handleClose={thumbnailMutation.isPending ? undefined : closeThumbnailModal}
        headerText="Miniatura materiału"
        bodyText={`Materiał „${thumbnailMaterial?.title ?? ''}”. Tutaj możesz ustawić lub usunąć jego miniaturę.`}
      >
        <Stack spacing={2} sx={{ pt: 2 }}>
          <label htmlFor="thumbnail-file">Wybierz zdjęcie</label>

          <Box
            component="input"
            id="thumbnail-file"
            type="file"
            accept=".jpg,.jpeg,.png,.webp"
            disabled={thumbnailMutation.isPending}
            onChange={(event) => setThumbnailFile(event.currentTarget.files?.[0] ?? null)}
            sx={{
              '&::file-selector-button': {
                color: '#000',
                backgroundColor: '#e0e0e0',
                border: '1px solid #bdbdbd',
                borderRadius: 1,
                px: 1.5,
                py: 0.75,
                mr: 1.5,
              },
            }}
          />

          <Button
            variant="contained"
            disabled={!thumbnailFile || thumbnailMutation.isPending}
            onClick={() => {
              if (thumbnailMaterial && thumbnailFile) {
                thumbnailMutation.mutate({
                  id: thumbnailMaterial.id,
                  file: thumbnailFile,
                })
              }
            }}
          >
            Zapisz miniaturę
          </Button>

          {thumbnailMaterial?.image_url && (
            <Button
              variant="outlined"
              color="error"
              disabled={thumbnailMutation.isPending}
              onClick={() => {
                thumbnailMutation.mutate({
                  id: thumbnailMaterial.id,
                  file: null,
                })
              }}
            >
              Usuń miniaturę
            </Button>
          )}

          <Button
            disabled={thumbnailMutation.isPending}
            onClick={closeThumbnailModal}
          >
            Anuluj
          </Button>
        </Stack>
      </BaseModal>

      <CustomAlert {...alert} />
    </>
  )
}