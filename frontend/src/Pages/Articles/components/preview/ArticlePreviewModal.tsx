import type { ArticleApiResponse } from "../../../../api/article/ArticleApiTypes"
import PreviewModal from "../../../../Components/PreviewModal/PreviewModal"
import { usePreviewLanguage, type PreviewLanguage } from "../../../../hooks/usePreviewLanguage"
import { usePrevieTheme } from "../../../../hooks/usePreviewTheme"
import ArticlePreview from "./ArticlePreview"

type ArticlePreviewModalProps = {
  article: ArticleApiResponse 
  open: boolean
  handleClose: () => void
}
 
export default function ArticlePreviewModal(props: ArticlePreviewModalProps) {
  return <ArticlePreviewContent key={props.article.language} {...props} />
}
 
function ArticlePreviewContent({
  article,
  open,
  handleClose,
}: ArticlePreviewModalProps) {
  const articleLanguage: PreviewLanguage =
    article.language === "pl" ? "pl" : "en"
 
  const { previewLanguage, setPreviewLanguage } =
    usePreviewLanguage()
  
  const { colors, themeMode, toggleTheme } = usePrevieTheme()
 
  const close = () => {
    setPreviewLanguage(articleLanguage)
    handleClose()
  }
 
  const renderPreview = (language: PreviewLanguage) =>
    language === articleLanguage ? (
      <ArticlePreview
        article={article}
        language={language}
        colors={colors}
      />
    ) : undefined
 
  return (
    <PreviewModal
      open={open}
      handleClose={close}
      headerText="Podgląd artykułu"
      bodyText=""
      previewLanguage={previewLanguage}
      setLanguage={setPreviewLanguage}
      previewTheme={themeMode}
      togglePreviewTheme={toggleTheme}
      PlChildren={renderPreview("pl")}
      EnChildren={renderPreview("en")}
    />
  )
}
 