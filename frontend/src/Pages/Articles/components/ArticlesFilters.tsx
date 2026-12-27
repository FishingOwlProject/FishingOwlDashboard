import { Autocomplete, Box, Stack, Tab, Tabs, TextField } from "@mui/material"
import type { LanguageFilter } from "../utils/filterArticles";

// Values must match ArticleLanguage from the API.
const LANGUAGE_TABS: { value: LanguageFilter; label: string }[] = [
  { value: "all", label: "Wszystkie" },
  { value: "pl", label: "Język polski" },
  { value: "en", label: "Język angielski" },
]

export const ARTICLES_PANEL_ID = "articles-tabpanel"
export const getArticlesTabId = (language: LanguageFilter) =>
  `articles-tab-${language}`

type ArticlesFiltersProps = {
  search: string
  onSearchChange: (search: string) => void
  language: LanguageFilter
  onLanguageChange: (language: LanguageFilter) => void
  tags: string[]
  onTagsChange: (tags: string[]) => void
  availableTags: string[]
}

export default function ArticlesFilters({
  search,
  onSearchChange,
  language,
  onLanguageChange,
  tags,
  onTagsChange,
  availableTags,
}: ArticlesFiltersProps) {
  return (
    <Stack spacing={2}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField
          type="search"
          label="Szukaj po tytule"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          fullWidth
        />
        <Autocomplete
          multiple
          filterSelectedOptions
          options={availableTags}
          value={tags}
          onChange={(_, newTags) => onTagsChange(newTags)}
          noOptionsText="Brak tagów"
          renderInput={(params) => <TextField {...params} label="Tagi" />}
          fullWidth
        />
      </Stack>

      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={language}
          onChange={(_, newLanguage: LanguageFilter) =>
            onLanguageChange(newLanguage)
          }
          aria-label="Filtruj artykuły według języka"
        >
          {LANGUAGE_TABS.map(({ value, label }) => (
            <Tab
              key={value}
              value={value}
              label={label}
              id={getArticlesTabId(value)}
              aria-controls={ARTICLES_PANEL_ID}
            />
          ))}
        </Tabs>
      </Box>
    </Stack>
  )
}
