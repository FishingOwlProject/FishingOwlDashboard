import type { ReactNode } from 'react'
import { IconButton, Tooltip } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'

type ItemActionsProps = {
  isPublished: boolean
  disabled?: boolean
  onTogglePublication: () => void
  onDelete: () => void
  onEdit?: () => void
  /** Replaces the default edit button, e.g. with a router link. */
  editButton?: ReactNode
}

export default function ItemActions({
  isPublished,
  disabled = false,
  onTogglePublication,
  onDelete,
  onEdit,
  editButton,
}: ItemActionsProps) {
  return (
    <>
      <Tooltip title="Zmień status publikacji">
        <span>
          <IconButton
            aria-label="Zmień status publikacji"
            disabled={disabled}
            onClick={onTogglePublication}
            sx={{ color: isPublished ? 'success.main' : 'text.secondary' }}
          >
            {isPublished ? <VisibilityIcon /> : <VisibilityOffIcon />}
          </IconButton>
        </span>
      </Tooltip>

      <Tooltip title="Edytuj">
        <span>
          {editButton ?? (
            <IconButton
              aria-label="Edytuj"
              disabled={disabled || !onEdit}
              onClick={onEdit}
              sx={{ color: 'primary.main' }}
            >
              <EditIcon />
            </IconButton>
          )}
        </span>
      </Tooltip>

      <Tooltip title="Usuń">
        <span>
          <IconButton
            aria-label="Usuń"
            disabled={disabled}
            onClick={onDelete}
            sx={{ color: 'error.main' }}
          >
            <DeleteIcon />
          </IconButton>
        </span>
      </Tooltip>
    </>
  )
}
