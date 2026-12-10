import { useState } from 'react'
import type { AlertColor } from '@mui/material'

export type AlertData = {
  isVisible: boolean,
  severity: AlertColor
  message: string,
  hideAlert: () => void
}

export type Alert = {
  alert: AlertData
  showSuccess: (message: string) => void
  showError: (message: string) => void
}

export type ReturnedAlert = {
  isVisible: boolean
  severity: AlertColor
  message: string
  onClose: () => void
}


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
