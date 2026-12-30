
import {
  Alert,
  AlertTitle,
  Slide,
  Snackbar,
  type AlertProps,
  type AlertColor,
  type SlideProps,
  type SnackbarProps,
} from '@mui/material'

import CheckIcon from '@mui/icons-material/Check'
import ErrorIcon from '@mui/icons-material/Error'
import InfoIcon from '@mui/icons-material/Info'
import ReportProblemIcon from '@mui/icons-material/ReportProblem'

import type { ReactNode } from 'react'

type CustomAlertProps = AlertProps & {
  title?: string
  message: string
  isVisible: boolean
  titleSize?: number
  messageSize?: number
  onClose: () => void
  snackbarProps?: SnackbarProps
}

const SlideTransition = (props: SlideProps) => {
  return <Slide {...props} direction="up" />
}

const alertColors: Record<
  AlertColor,
  { background: string; border: string; text: string }
> = {
  success: {
    background: 'rgba(19, 222, 185, 0.18)',
    border: 'rgba(19, 222, 185, 0.45)',
    text: '#13DEB9',
  },
  info: {
    background: 'rgba(73, 190, 255, 0.18)',
    border: 'rgba(73, 190, 255, 0.45)',
    text: '#49BEFF',
  },
  warning: {
    background: 'rgba(255, 174, 31, 0.18)',
    border: 'rgba(255, 174, 31, 0.45)',
    text: '#FFAE1F',
  },
  error: {
    background: 'rgba(250, 137, 107, 0.18)',
    border: 'rgba(250, 137, 107, 0.45)',
    text: '#FA896B',
  },
}

export default function CustomAlert({
  title,
  message,
  isVisible,
  titleSize = 20,
  messageSize = 16,
  onClose,
  snackbarProps,
  ...props
}: CustomAlertProps) {
  const icons: Record<AlertColor, ReactNode> = {
    success: <CheckIcon sx={{ fontSize: titleSize + 4 }} />,
    info: <InfoIcon sx={{ fontSize: titleSize + 4 }} />,
    warning: <ReportProblemIcon sx={{ fontSize: titleSize + 4 }} />,
    error: <ErrorIcon sx={{ fontSize: titleSize + 4 }} />,
  }

  const severity = props.severity
  const colors = severity ? alertColors[severity] : undefined

  const defaultTitle = severity
    ? severity.charAt(0).toUpperCase() + severity.slice(1)
    : ''

  return (
    <Snackbar
      open={isVisible}
      {...snackbarProps}
      onClose={onClose}
      slots={{ transition: SlideTransition }}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      autoHideDuration={7000}
    >
      <Alert
        {...props}
        variant="standard"
        icon={severity ? icons[severity] : undefined}
        severity={severity}
        onClick={onClose}
        sx={{
          width: '100%',
          minWidth: { xs: 'auto', sm: 340 },
          maxWidth: 440,
          cursor: 'pointer',
          alignItems: 'center',
          border: `1px solid ${colors?.border ?? 'divider'}`,
          borderRadius: 2,
          backgroundColor: colors?.background ?? 'background.paper',
          color: 'text.primary',
          boxShadow: '0 8px 28px rgba(0, 0, 0, 0.28)',

          '& .MuiAlert-icon': {
            color: colors?.text,
            alignItems: 'center',
            opacity: 1,
          },

          '& .MuiAlert-message': {
            width: '100%',
            fontSize: messageSize,
            lineHeight: 1.6,
            color: colors?.text ?? 'text.primary',
          },

          '& .MuiAlert-action': {
            color: 'text.secondary',
          },

          ...props.sx,
        }}
      >
        <AlertTitle
          sx={{
            color: colors?.text ?? 'text.primary',
            fontSize: titleSize,
            fontWeight: 700,
            mb: 0.5,
          }}
        >
          {title ?? defaultTitle}
        </AlertTitle>

        {message}
      </Alert>
    </Snackbar>
  )
}
