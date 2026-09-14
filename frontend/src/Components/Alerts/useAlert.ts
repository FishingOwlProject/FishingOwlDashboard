import { useState } from 'react'
import type { AlertColor } from '@mui/material'

export const useAlert = () => {
  const [alertOpen, setAlertOpen] = useState(false)
  const [alertType, setAlertType] = useState<AlertColor>('success')
  const [alertMessage, setAlertMessage] = useState('')

  const showSuccess = (message: string) => {
    setAlertType('success')
    setAlertMessage(message)
    setAlertOpen(true)
  }

  const showError = (message: string) => {
    setAlertType('error')
    setAlertMessage(message)
    setAlertOpen(true)
  }

  const hideAlert = () => {
    setAlertOpen(false)
  }

  return {
    alert: {
      isVisible: alertOpen,
      severity: alertType,
      message: alertMessage,
      onClose: hideAlert,
    },
    showSuccess,
    showError,
  }
}
