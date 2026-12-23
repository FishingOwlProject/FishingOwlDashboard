
import { Box, Button, Typography } from '@mui/material'

import { Add, Visibility as VisibilityIcon } from '@mui/icons-material'

import type { ProtectedCatchApiResponse } from '../../api/protectedCatch/ProtectedCatchApiResponse'
import { queryClient } from '../../router'

import ProtectedCatchesCards from './components/protectedCatchesCards/ProtectedCatchesCards'
import ProtectedCatchesPreviewModal from './components/preview/ProtectedCatchesPreviewModal'
import ProtectedCatchesTogglePublicationStatusModal from './components/protectedCatchesTogglePublicationStatusModal/ProtectedCatchesTogglePublicationStatusModal'

import { useOpenPreviedProtectedCatchesModal } from './components/preview/useOpenPreviedProtectedCatchesModal'
import { useDeleteProtectedCatchesSection } from './hooks/useDeleteProtectedCatchesSection'
import { useToggleProtectedCatchesPublicationStatus } from './hooks/useToggleProtectedCatchesPublicationStatus'
import { useProtectedCatchesModal } from './hooks/useProtectedCatchesModal'
import { useReorderProtectedCatchesSection } from './hooks/useReorderProtectedCatchesSection'
import { useUpdateProtectedCatchSection } from './hooks/useUpdateProtectedCatchSection'
import type { ProtectedCatchUpdate } from '../../api/protectedCatch/protectedCatchUpdateSchema.ts'
import ProtectedCatchesDeleteModal from './components/modals/protectedCatchesDeleteModal/ProtectedCatchesDeleteModal.tsx'
import type { ProtectedCatchCreate } from '../../api/protectedCatch/protectedCatchCreateSchema.ts'
import { useCreateProtectedCatchSection } from './components/forms/Create/useCreateProtectedCatchSection.ts'
import { useState } from 'react'
import ProtectedCatchesCreateModal from './components/modals/protectedCatchesCreateModal/ProtectedCatchesCreateModal.tsx'
import ProtectedCatchesTabs from './components/ProtectedCatchesTabs.tsx'

type ProtectedCatchesPageProps = {
  pageContent: ProtectedCatchApiResponse[] | undefined
}

export default function ProtectedCatchesPage({
  pageContent,
}: ProtectedCatchesPageProps) {
  const {
    modal,
    openDeleteModal,
    openPublicationStatusModal,
    closeModal,
  } = useProtectedCatchesModal()

  const {
    previewOpen,
    handleOpenPreview,
    handleClosePreview,
  } = useOpenPreviedProtectedCatchesModal()

  const [createModalOpen, setCreateModalOpen] = useState(false)

  const { createProtectedCatchSectionMutation } =
    useCreateProtectedCatchSection()

  const handleCreate = async (
    values: ProtectedCatchCreate
  ): Promise<void> => {
    await createProtectedCatchSectionMutation.mutateAsync(values)

    await queryClient.invalidateQueries({
      queryKey: ['protectedCatches'],
    })

    setCreateModalOpen(false)
  }

  const { deleteProtectedCatchesSectionMutation } =
    useDeleteProtectedCatchesSection()

  const { togglePublicationStatusMutation } =
    useToggleProtectedCatchesPublicationStatus()

  const handleDelete = () => {
    if (modal?.type !== 'delete') return

    deleteProtectedCatchesSectionMutation.mutate(modal.section, {
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['protectedCatches'],
        })

        closeModal()
      },
    })
  }

  const handleTogglePublicationStatus = () => {
    if (modal?.type !== 'publicationStatus') return

    togglePublicationStatusMutation.mutate(modal.section, {
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['protectedCatches'],
        })

        closeModal()
      },
    })
  }

  const { reorderProtectedCatchesSectionMutation } = useReorderProtectedCatchesSection()

  const handleReorder = (
    id: number,
    direction: 'up' | 'down'
  ) => {
    reorderProtectedCatchesSectionMutation.mutate(
      { id, direction },
      {
        onSuccess: async () => {
          await queryClient.invalidateQueries({
            queryKey: ['protectedCatches'],
          })
        },
      }
    )
  }

  const { updateProtectedCatchSectionMutation } =
  useUpdateProtectedCatchSection()

  const handleUpdate = (
    id: number,
    values: ProtectedCatchUpdate
  ) => {
    updateProtectedCatchSectionMutation.mutateAsync(
      {
        id,
        data: values,
      },
      {
        onSuccess: async () => {
          await queryClient.invalidateQueries({
            queryKey: ['protectedCatches'],
          })
        },
      }
    )
  }

  return (
    <>
      <Typography variant="h1">
        Zarządzaj stroną 'Jak zachowywać się po złowieniu ryb chronionych'
      </Typography>

      <Box
        sx={{
          display: 'flex',
          gap: 2,
          flexWrap: 'wrap',
          py: 3,
        }}
      >
        <Button
          onClick={() => setCreateModalOpen(true)}
          variant="contained"
          startIcon={<Add />}
          color="primary"
          size="large"
        >
          Utwórz kolejną sekcję
        </Button>

        <Button
          variant="outlined"
          startIcon={<VisibilityIcon />}
          color="info"
          size="large"
          onClick={handleOpenPreview}
        >
          Podgląd w aplikacji
        </Button>
      </Box>
      <ProtectedCatchesTabs 
      />

      {pageContent && pageContent.length > 0 && (
        <>
          <ProtectedCatchesCards
            pageContent={pageContent}
            handleOpenDeleteModal={openDeleteModal}
            handleOpenPublicationStatusModal={openPublicationStatusModal}
            handleReorder={handleReorder}
            handleUpdate={handleUpdate}
            isReordering={reorderProtectedCatchesSectionMutation.isPending}
            isUpdating={updateProtectedCatchSectionMutation.isPending}
          />

          <ProtectedCatchesPreviewModal
            handleClose={handleClosePreview}
            protectedCatches={pageContent}
            open={previewOpen}
          />
        </>
      )}

      {modal?.type === 'delete' && (
        <ProtectedCatchesDeleteModal
          open
          handleCancel={closeModal}
          handleDelete={handleDelete}
          isDeleting={deleteProtectedCatchesSectionMutation.isPending}
        />
      )}

      {modal?.type === 'publicationStatus' && (
        <ProtectedCatchesTogglePublicationStatusModal
          open
          handleCancel={closeModal}
          handleConfirm={handleTogglePublicationStatus}
          isUpdating={togglePublicationStatusMutation.isPending}
        />
      )}

      <ProtectedCatchesCreateModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onCreate={handleCreate}
        loading={createProtectedCatchSectionMutation.isPending}
      />
    </>
  )
}