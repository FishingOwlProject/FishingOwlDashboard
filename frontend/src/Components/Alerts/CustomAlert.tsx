import { Alert, AlertTitle, type AlertProps } from '@mui/material'
import CheckIcon from '@mui/icons-material/Check';
import ErrorIcon from '@mui/icons-material/Error';
import InfoIcon from '@mui/icons-material/Info';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import type { AlertColor } from '@mui/material'

type CustomAlertProps = AlertProps & {
  title?: string
  message: string
  isVisible: boolean
  titleSize?: number
  messageSize?: number
  onClose: () => void
}


export default function CustomAlert({
  title,
  message,
  isVisible,
  titleSize = 20,
  messageSize = 16,
  onClose,
  ...props
}: CustomAlertProps) {
  
  const icon: Record<AlertColor, React.ReactNode> = {
    success: <CheckIcon sx={{ fontSize: titleSize + 4 }} />,
    info: <InfoIcon sx={{ fontSize: titleSize + 4 }} />,
    warning: <ReportProblemIcon sx={{ fontSize: titleSize + 4 }} />,
    error: <ErrorIcon sx={{ fontSize: titleSize + 4 }} />,
  }
  const severity = props.severity

  const defaultTitle =
    String(severity).charAt(0).toUpperCase() +
    String(severity).slice(1)

  return (
    <Alert
      {...props}
      icon={severity ? icon[severity] : undefined}
      aria-hidden={!isVisible}
      severity={severity}
      onClick={onClose}
      sx={{
        position: 'fixed',
        bottom: 24,
        left: '80%',
        zIndex: 10,
        cursor: 'pointer',

        transform: isVisible
          ? 'translate(-50%, 0)'
          : 'translate(-50%, 100px)',

        opacity: isVisible ? 1 : 0,

        transition: `
          transform 250ms ease-in-out,
          opacity 250ms ease-in-out
        `,

        pointerEvents: isVisible ? 'auto' : 'none',

        fontSize: messageSize,

        ...props.sx
      }}
    >
      <AlertTitle
        sx={{
          fontSize: titleSize
        }}
      >{title ?? defaultTitle}</AlertTitle>
      {message}
    </Alert>
  )
}
