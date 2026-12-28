import { createContext, useContext, useState, type ReactNode } from 'react'

import { useNavigate } from '@tanstack/react-router'

import CustomAlert from './CustomAlert'

type TableRoute =
  | '/fish'
  | '/recipe'
  | '/ecoTip'
  | '/fishingMethod'
  | '/material'
  | '/quiz'

type SaveSuccessContextType = {
  goToTable: (
    to: TableRoute,
    message: string,
    severity?: 'success' | 'warning',
  ) => Promise<void>
}

const SaveSuccessContext =
  createContext<SaveSuccessContextType | null>(null)

export function SaveSuccessProvider({
  children,
}: {
  children: ReactNode
}) {
  const navigate = useNavigate()

  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)

  const [severity, setSeverity] =
    useState<'success' | 'warning'>('success')

  const goToTable = async (
    to: TableRoute,
    message: string,
    severity: 'success' | 'warning' = 'success',
  ) => {
    await navigate({
      to,
      replace: true,
    })

    setMessage(message)
    setSeverity(severity)
    setVisible(true)
  }

  return (
    <SaveSuccessContext.Provider value={{ goToTable }}>
      {children}

      <CustomAlert
        isVisible={visible}
        severity={severity}
        title={
          severity === 'success'
            ? 'Sukces'
            : 'Ostrzeżenie'
        }
        message={message}
        onClose={() => setVisible(false)}
      />
    </SaveSuccessContext.Provider>
  )
}

export function useSaveSuccess() {
  const context = useContext(SaveSuccessContext)

  if (!context) {
    throw new Error(
      'useSaveSuccess wymaga SaveSuccessProvider.',
    )
  }

  return context
}