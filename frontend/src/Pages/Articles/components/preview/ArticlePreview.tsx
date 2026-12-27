import { Box, Chip, Stack, Typography } from "@mui/material"
import { EditorContent, useEditor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import type { ArticleApiResponse } from "../../../../api/article/ArticleApiTypes"
import type { PreviewLanguage } from "../../../../hooks/usePreviewLanguage"
import type { PreviewAppColors } from "../../../../types/PreviewAppColors"

export type PreviewArticle = Pick<ArticleApiResponse, "title" | "content"> & {
  language: ArticleApiResponse["language"]
  createdAt?: string
  articleTags: { id: number | string; name: string }[]
}
 
const COPY = {
  pl: { back: "Wróć", locale: "pl-PL" },
  en: { back: "Back", locale: "en-GB" },
} satisfies Record<PreviewLanguage, { back: string; locale: string }>
 
type ArticlePreviewProps = {
  article: PreviewArticle
  language: PreviewLanguage
  colors: PreviewAppColors
}
 
export default function ArticlePreview({
  article,
  language,
  colors,
}: ArticlePreviewProps) {
  const { back, locale } = COPY[language]
 
  // Read-only editor. Use the same extensions as your article editor.
  const editor = useEditor(
    {
      extensions: [StarterKit.configure({ link: { openOnClick: false } })],
      content: article.content,
      editable: false,
    },
    [article.content],
  )
 
  // A new, unsaved article has no date yet, so show today's.
  const date = new Date(article.createdAt ?? Date.now()).toLocaleDateString(
    locale,
    { year: "numeric", month: "long", day: "numeric" },
  )
 
  return (
    // Phone-sized frame
    <Box
      sx={{
        mt: 3,
        mx: "auto",
        width: "100%",
        maxWidth: 390,
        height: "min(660px, 65vh)",
        display: "flex",
        flexDirection: "column",
        p: 2,
        border: "8px solid #1f2937",
        borderRadius: "32px",
        bgcolor: colors.background.app,
        color: colors.text.main,
      }}
    >
      {/* Visual only, there is nowhere to go back to in a preview */}
      <Typography sx={{ color: colors.primary, fontWeight: 600 }}>
        ← {back}
      </Typography>
 
      <Box sx={{ flex: 1, overflowY: "auto", pt: "20px", pb: 4 }}>
        <Typography
          component="h1"
          sx={{ fontSize: 28, fontWeight: 700, lineHeight: "36px" }}
        >
          {article.title}
        </Typography>
 
        <Typography sx={{ mt: "10px", fontSize: 13, color: colors.text.muted }}>
          {date}
        </Typography>
 
        {article.articleTags.length > 0 && (
          <Stack direction="row" useFlexGap sx={{ flexWrap: "wrap", gap: 1, mt: "14px" }}>
            {article.articleTags.map((tag) => (
              <Chip
                key={tag.id}
                label={tag.name}
                size="small"
                variant="outlined"
                sx={{
                  color: colors.primary,
                  bgcolor: colors.background.primarySoft,
                  borderColor: colors.border.subtle,
                }}
              />
            ))}
          </Stack>
        )}
 
        <Box
          sx={{
            mt: 3,
            overflowWrap: "anywhere",
            "& a": { color: colors.primary },
            "& img": { maxWidth: "100%", height: "auto" },
          }}
        >
          <EditorContent editor={editor} />
        </Box>
      </Box>
    </Box>
  )
}
 