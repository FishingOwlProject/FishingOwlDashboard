import type { ProtectedCatchApiResponse } from '../../../../api/protectedCatch/ProtectedCatchApiResponse'
import ProtectedCatchesPreviewContent from './ProtectedCatchesPreviewContent/ProtectedCatchesPreviewContent'
import { usePrevieTheme } from '../../../../hooks/usePreviewTheme'
import { usePreviewLanguage } from '../../../../hooks/usePreviewLanguage'
import PreviewModal from '../../../../Components/PreviewModal/PreviewModal'

type ProtectedCatchesPreviewModalProps = {
  protectedCatches: ProtectedCatchApiResponse[]
  open: boolean
  handleClose: () => void
}

export default function ProtectedCatchesPreviewModal({
  open,
  protectedCatches,
  handleClose,
}: ProtectedCatchesPreviewModalProps) {
  const { colors, themeMode, toggleTheme } = usePrevieTheme()
  const { previewLanguage, setPreviewLanguage } = usePreviewLanguage()
  
  return (
    <PreviewModal
      open={open}
      headerText="Podgląd strony"
      bodyText="Tak będzie wyglądać strona 'Jak zachować się w przypadku złowienia ryby chronionej' w aplikacji mobilnej."
      previewLanguage={previewLanguage}
      previewTheme={themeMode}
      PlChildren={
        <ProtectedCatchesPreviewContent
          language={protectedCatches[0].language}
          protectedCatches={protectedCatches}
          colors={colors}
          themeMode={themeMode}
          toggleTheme={toggleTheme}
        />
      }
      handleClose={handleClose}
      togglePreviewTheme={toggleTheme}
      setLanguage={setPreviewLanguage}
    >
    </PreviewModal>
  )
}
