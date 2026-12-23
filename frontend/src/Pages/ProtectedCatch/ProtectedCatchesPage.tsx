
import { Box, Button, Typography } from '@mui/material'

import VisibilityIcon from '@mui/icons-material/Visibility'

import ProtectedCatchesCards from './components/protectedCatchesCards/ProtectedCatchesCards'
import ProtectedCatchesPreviewModal from './components/preview/ProtectedCatchesPreviewModal'

import type { ProtectedCatchApiResponse } from '../../api/protectedCatch/ProtectedCatchApiResponse'
import ProtectedCatchesDeleteModal from './components/protectedCatchesDeleteModal/ProtectedCatchesDeleteModal'
import { useOpenPreviedProtectedCatchesModal } from './components/preview/useOpenPreviedProtectedCatchesModal'
import { useOpenProtectedCatchesDeteleModal } from './components/protectedCatchesDeleteModal/useOpenProtectedCatchesDeteleModal'
import { useDeleteProtectedCatchesSection } from './hooks/useDeleteProtectedCatchesSection'
import { useSelectProtectedCatchesSection } from './hooks/useSelectProtectedCatchesSection'
import type { DeleteProtectedCatchSectionArguments } from '../../api/protectedCatch/deleteProtectedCatchSection'
import { queryClient } from '../../router'
import { Add } from '@mui/icons-material'

type ProtectedCatchesPageProps = {
  pageContent: ProtectedCatchApiResponse[] | undefined
}

export default function ProtectedCatchesPage({
  pageContent,
}: ProtectedCatchesPageProps) {
  const { 
    selectedProtectedCatchesSection, 
    setSelectedProtectedCatchesSection 
  } = useSelectProtectedCatchesSection()
  
  const { 
    handleClosePreview, 
    handleOpenPreview, 
    previewOpen 
  } = useOpenPreviedProtectedCatchesModal()
  
  const { 
    handleClose, 
    handleOpen, 
    modalOpen 
  } = useOpenProtectedCatchesDeteleModal()
  
  const { deleteProtectedCatchesSectionMutation } = useDeleteProtectedCatchesSection()

  const handleOpenDeleteModal = (section: DeleteProtectedCatchSectionArguments) => {
    setSelectedProtectedCatchesSection(section)
    handleOpen()
  }

  const handleDelete = () => {
    if(!selectedProtectedCatchesSection) return

    deleteProtectedCatchesSectionMutation.mutate(selectedProtectedCatchesSection, {
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: ['protectedCatches']
        })
        
        handleClose()
        setSelectedProtectedCatchesSection(null)
      },
    })
  }

  const handleCancelDeleteModal = () => {
    setSelectedProtectedCatchesSection(null)
    handleClose()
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
          py: 3
        }}
      >
        <Button
          variant="contained"
          startIcon={<Add />}
          color="primary"
          size='large'
        >
          Utwórz kolejną sekcję
        </Button>

        <Button
          variant="outlined"
          startIcon={<VisibilityIcon />}
          color="info"
          size='large'
          onClick={handleOpenPreview}
        >
          Podgląd w aplikacji
        </Button>
      </Box>
      
      {
        !pageContent || pageContent.length === 0
          ? null
          :
          <>     
            <ProtectedCatchesCards
              handleOpenDeleteModal={handleOpenDeleteModal}
              pageContent={pageContent}
            />
    
            <ProtectedCatchesPreviewModal
              handleClose={handleClosePreview}
              protectedCatches={pageContent}
              open={previewOpen}
            />
    
            <ProtectedCatchesDeleteModal
              isDeleting={deleteProtectedCatchesSectionMutation.isPending}
              handleCancel={handleCancelDeleteModal}
              handleDelete={handleDelete}
              open={modalOpen}
            />
          </>
      }
    </>
  )
}
