import { Box } from '@mui/material'

import type { ProtectedCatchApiResponse } from '../../../../api/protectedCatch/ProtectedCatchApiResponse'
import type { DeleteProtectedCatchSectionArguments } from '../../../../api/protectedCatch/deleteProtectedCatchesSection'
import type { ToggleProtectedCatchSectionPublicationStatusArguments } from '../../../../api/protectedCatch/toggleProtectedCatchesSectionPublicationStatus'

import ProtectedCatchesCard from './ProtectedCatchesCard'
import type { ProtectedCatchUpdate } from '../../../../api/protectedCatch/protectedCatchUpdateSchema.ts'

type ProtectedCatchesCardsProps = {
  pageContent: ProtectedCatchApiResponse[]

  handleOpenDeleteModal: (
    section: DeleteProtectedCatchSectionArguments
  ) => void

  handleOpenPublicationStatusModal: (
    section: ToggleProtectedCatchSectionPublicationStatusArguments
  ) => void

  handleReorder: (
    id: number,
    direction: 'up' | 'down'
  ) => void

  handleUpdate: (
    id: number,
    values: ProtectedCatchUpdate
  ) => void

  isReordering: boolean
  isUpdating: boolean
}

export default function ProtectedCatchesCards({
  pageContent,
  handleOpenDeleteModal,
  handleOpenPublicationStatusModal,
  handleReorder,
  handleUpdate,
  isReordering,
  isUpdating,
}: ProtectedCatchesCardsProps) {
  const sortedSections = [...pageContent].sort(
    (a, b) => a.orderNumber - b.orderNumber
  )

  return (
    <Box>
      {sortedSections.map((section, index) => (
        <ProtectedCatchesCard
          key={section.id}
          section={section}
          openDeleteModal={handleOpenDeleteModal}
          openPublicationStatusModal={handleOpenPublicationStatusModal}
          onMove={(direction: 'up' | 'down') =>
            handleReorder(section.id, direction)
          }
          onSave={handleUpdate}
          isFirst={index === 0}
          isLast={index === sortedSections.length - 1}
          isReordering={isReordering}
          isUpdating={isUpdating}
        />
      ))}
    </Box>
  )
}