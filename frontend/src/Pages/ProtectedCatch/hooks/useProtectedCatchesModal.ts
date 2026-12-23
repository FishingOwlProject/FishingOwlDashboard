
import { useState } from 'react'

import type { DeleteProtectedCatchSectionArguments } from '../../../api/protectedCatch/deleteProtectedCatchesSection'
import type { ToggleProtectedCatchSectionPublicationStatusArguments } from '../../../api/protectedCatch/toggleProtectedCatchesSectionPublicationStatus'

type ProtectedCatchesModalState =
  | {
      type: 'delete'
      section: DeleteProtectedCatchSectionArguments
    }
  | {
      type: 'publicationStatus'
      section: ToggleProtectedCatchSectionPublicationStatusArguments
    }
  | null

export function useProtectedCatchesModal() {
  const [modal, setModal] = useState<ProtectedCatchesModalState>(null)

  const openDeleteModal = (
    section: DeleteProtectedCatchSectionArguments,
  ) => {
    setModal({
      type: 'delete',
      section,
    })
  }

  const openPublicationStatusModal = (
    section: ToggleProtectedCatchSectionPublicationStatusArguments,
  ) => {
    setModal({
      type: 'publicationStatus',
      section,
    })
  }

  const closeModal = () => {
    setModal(null)
  }

  return {
    modal,
    openDeleteModal,
    openPublicationStatusModal,
    closeModal,
  }
}
