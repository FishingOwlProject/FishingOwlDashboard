import { Button, Stack, Typography } from "@mui/material"
import BaseModal, { type BaseModalProps } from "../Modal/BaseModal"
import type { PreviewLanguage } from "../../hooks/usePreviewLanguage"
import type { ThemeMode } from "../../types/PreviewAppColors"
import type { ReactNode } from "react"

export type PreviewModalProps = BaseModalProps & {
  previewLanguage: PreviewLanguage
  previewTheme: ThemeMode
  EnChildren?: ReactNode
  PlChildren?: ReactNode
  togglePreviewTheme: () => void
  setLanguage: (language: PreviewLanguage) => void
}

export default function PreviewModal({
  open,
  previewLanguage,
  previewTheme,
  bodyText,
  headerText,
  maxWidth,
  EnChildren,
  PlChildren,
  togglePreviewTheme,
  setLanguage,
  handleClose,
}: PreviewModalProps) {
  return (
    <BaseModal
      open={open}
      handleClose={handleClose}
      headerText={headerText}
      bodyText={bodyText}
      maxWidth={maxWidth}
      variant='regular'
    >
      <Stack
        direction="row"
        spacing={2}
        sx={{
          mt: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Button
          variant={previewLanguage === 'pl' ? 'contained' : 'outlined'}
          onClick={() => setLanguage('pl')}
        >
          PL
        </Button>

        <Button
          variant={previewLanguage === 'en' ? 'contained' : 'outlined'}
          onClick={() => setLanguage('en')}
        >
          EN
        </Button>
        <Button
          onClick={togglePreviewTheme}
          variant='outlined'
          sx={{
            my: 2
          }}
        >
          {
            previewTheme === 'light'
              ? 'Tryb ciemny'
              : 'Tryb jasny'
          }
        </Button>
      </Stack>
      {/* Renders children based on the provided language */}
      {
        previewLanguage === 'en'
          ? EnChildren
          : PlChildren
      }

      {/* Renders no preview when there's no child */}
      {
        (
          previewLanguage === 'en' ? EnChildren : PlChildren) ?? (
            <Typography
              variant="body1"
              sx={{
                mt: 4,
                textAlign: 'center',
                color: 'text.secondary'
              }}
            >
              Brak podglądu
            </Typography>
        )
      }
    </BaseModal>
  )
}