import { Alert, AlertTitle, Slide, Snackbar, type AlertProps } from '@mui/material'
import CheckIcon from '@mui/icons-material/Check';
import ErrorIcon from '@mui/icons-material/Error';
import InfoIcon from '@mui/icons-material/Info';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import type { AlertColor, SlideProps, SnackbarProps } from '@mui/material'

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
  return <Slide {...props} direction="up" />;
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
    <Snackbar 
      open={isVisible}
      {...snackbarProps}
      onClose={onClose}
      slots={{ transition: SlideTransition }}
      anchorOrigin={{ vertical:'bottom', horizontal:'right' }} 
      autoHideDuration={3000} 
    >
      <Alert
        {...props}
        variant='filled'
        icon={severity ? icon[severity] : undefined}
        severity={severity}
        onClick={onClose}
        sx={{
          cursor: 'pointer',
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
    </Snackbar>
  )
}
