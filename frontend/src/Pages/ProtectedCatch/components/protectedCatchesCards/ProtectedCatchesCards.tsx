
import {
  Box,
} from '@mui/material'

import type { ProtectedCatchApiResponse } from '../../../../api/protectedCatch/ProtectedCatchApiResponse'
import type { DeleteProtectedCatchSectionArguments } from '../../../../api/protectedCatch/deleteProtectedCatchSection'
import ProtectedCatchesCard from './ProtectedCatchesCard'

type ProtectedCatchesCardsProps = {
  pageContent: ProtectedCatchApiResponse[]
  handleOpenDeleteModal: (section: DeleteProtectedCatchSectionArguments) => void
}


export default function ProtectedCatchesCards({
  pageContent,
  handleOpenDeleteModal: openDeleteModal,
}: ProtectedCatchesCardsProps) {
  return (
    <Box>
      {pageContent.map((section) => (
        <ProtectedCatchesCard 
          openDeleteModal={() => openDeleteModal({ id: section.id, language: section.language })}
          section={section}
        />
      ))}
    </Box>
  )
}
