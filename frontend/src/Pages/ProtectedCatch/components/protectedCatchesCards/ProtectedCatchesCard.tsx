import { useState } from 'react'

import {
  Box,
  IconButton,
  Paper,
  Typography,
} from '@mui/material'

import {
  Delete,
  Visibility,
  KeyboardArrowUp,
  KeyboardArrowDown,
  Edit,
} from '@mui/icons-material'

import type { DeleteProtectedCatchSectionArguments } from '../../../../api/protectedCatch/deleteProtectedCatchesSection'
import type { ProtectedCatchApiResponse } from '../../../../api/protectedCatch/ProtectedCatchApiResponse'
import type { ToggleProtectedCatchSectionPublicationStatusArguments } from '../../../../api/protectedCatch/toggleProtectedCatchesSectionPublicationStatus'

import EditedProtectedCatchesCardContent from './EditedProtectedCatchesCardContent'
import type { ProtectedCatchUpdate } from '../../../../api/protectedCatch/protectedCatchUpdateSchema.ts'
import { useProtectedCatchForm } from '../forms/Update/useProtectedCatchForm.ts.ts'
import { getProtectedCatchFormValues } from '../forms/Update/protectedCatchFormTypes.ts'
import { ProtectedCatchForm } from '../forms/Update/ProtectedCatchForm.tsx'

type ProtectedCatchesCardProps = {
  section: ProtectedCatchApiResponse

  openDeleteModal: (
    section: DeleteProtectedCatchSectionArguments
  ) => void

  openPublicationStatusModal: (
    section: ToggleProtectedCatchSectionPublicationStatusArguments
  ) => void

  onMove: (direction: 'up' | 'down') => void

  onSave: (
    id: number,
    values: ProtectedCatchUpdate
  ) => void

  isFirst: boolean
  isLast: boolean
  isReordering: boolean
  isUpdating: boolean
}

export default function ProtectedCatchesCard({
  section,
  openDeleteModal,
  openPublicationStatusModal,
  onMove,
  onSave,
  isFirst,
  isLast,
  isReordering,
  isUpdating,
}: ProtectedCatchesCardProps) {
  const [isEditing, setIsEditing] = useState(false)

  const { form } = useProtectedCatchForm({
    initialValues: getProtectedCatchFormValues(section),

    onSubmit: async (values) => {
      onSave(section.id, values)
      setIsEditing(false)
    },
  })

  const handleCancelEdit = () => {
    form.reset()
    setIsEditing(false)
  }

  return (
    <Paper
      elevation={0}
      sx={{
        px: 8,
        py: 6,
        mb: 6,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Box
        sx={{
          marginBottom: 4,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <Typography
          variant="body1"
          component="p"
          color="textSecondary"
        >
          {section.isPublished ? 'Opublikowana' : 'Nie opublikowana'}
        </Typography>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            marginLeft: 'auto',
            gap: 0.5,
          }}
        >
          <IconButton
            disabled={isFirst || isReordering || isEditing}
            onClick={() => onMove('up')}
            color="primary"
            aria-label="Przesuń sekcję w górę"
          >
            <KeyboardArrowUp />
          </IconButton>

          <IconButton
            disabled={isLast || isReordering || isEditing}
            onClick={() => onMove('down')}
            color="primary"
            aria-label="Przesuń sekcję w dół"
          >
            <KeyboardArrowDown />
          </IconButton>
        </Box>

        <IconButton
          disabled={isEditing}
          onClick={() =>
            openPublicationStatusModal({ id: section.id })
          }
          sx={{
            borderRadius: '50%',
            aspectRatio: '1/1',
            color: section.isPublished ? 'success.main' : 'text.secondary',
          }}
        >
          <Visibility fontSize="medium" />
        </IconButton>
        
        <IconButton
          disabled={isUpdating}
          onClick={() => setIsEditing(true)}
          color="primary"
          aria-label="Edytuj sekcję"
          sx={{
            borderRadius: '50%',
            aspectRatio: '1/1',
            color: 'primary.main',
          }}
        >
          <Edit fontSize="medium" />
        </IconButton>
        
        <IconButton
          disabled={isEditing}
          onClick={() =>
            openDeleteModal({
              id: section.id,
              language: section.language,
            })
          }
          sx={{
            borderRadius: '50%',
            aspectRatio: '1/1',
            color: 'error.main',
          }}
        >
          <Delete fontSize="medium" />
        </IconButton>
      </Box>

      {isEditing ? (
        <ProtectedCatchForm
          form={form}
          loading={isUpdating}
          onCancel={handleCancelEdit}
        />
      ) : (
        <>
          <Typography
            variant="h5"
            component="h2"
            sx={{ mb: 4, fontWeight: 600, fontSize: 32 }}
          >
            {section.sectionTitle}
          </Typography>

          <EditedProtectedCatchesCardContent
            content={section.sectionContent}
          />
        </>
      )}
    </Paper>
  )
}