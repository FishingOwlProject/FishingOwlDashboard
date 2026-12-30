import {
  Autocomplete,
  Box,
  Chip,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material"

import type { LanguageFilter } from "../utils/filterArticles"

const LANGUAGE_TABS: { value: LanguageFilter; label: string }[] = [
  { value: "all", label: "Wszystkie" },
  { value: "pl", label: "Język polski" },
  { value: "en", label: "Język angielski" },
]

export const ARTICLES_PANEL_ID = "articles-tabpanel"

export const getArticlesTabId = (language: LanguageFilter) =>
  `articles-tab-${language}`

const fieldSx = {
  flex: 1,
  minWidth: 0,
  width: "100%",
  "& .MuiOutlinedInput-root": {
    display: "flex",
    alignItems: "center",
    height: 48,
    borderRadius: 1.5,
    flexWrap: "nowrap",
    "&:hover fieldset, &.Mui-focused fieldset": {
      borderColor: "primary.main",
    },
  },
}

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
      <Stack
        direction="row"
        spacing={2}
        alignItems="center"
        sx={{ width: "100%" }}
      >
        <TextField
          type="search"
          label="Szukaj po tytule"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          sx={fieldSx}
        />

       <Autocomplete
          multiple
          disableCloseOnSelect
          options={availableTags}
          value={tags}
          onChange={(_, newTags) => onTagsChange(newTags)}
          noOptionsText="Brak tagów"
          renderInput={(params) => (
            <TextField {...params} label="Tagi" />
          )}
          sx={{
            ...fieldSx,
            "& .MuiOutlinedInput-root": {
              minHeight: 48,
              height: "auto",
              borderRadius: 1.5,
              flexWrap: "wrap",
              py: 0.5,
              "&:hover fieldset, &.Mui-focused fieldset": {
                borderColor: "primary.main",
              },
            },
          }}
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