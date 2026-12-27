import { useMemo, useState } from "react"
import type { ArticleApiResponse } from "../../../api/article/ArticleApiTypes"
import { filterArticles, getAvailableTags, normalize, type LanguageFilter } from "../utils/filterArticles"

export function useArticlesFilters(articles: ArticleApiResponse[] | undefined) {
  const [search, setSearch] = useState("")
  const [language, setLanguage] = useState<LanguageFilter>("all")
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const availableTags = useMemo(
    () => getAvailableTags(articles ?? [], language),
    [articles, language],
  )

  const tags = useMemo(() => {
    const selectedKeys = new Set(selectedTags.map(normalize))
    return availableTags.filter((tag) => selectedKeys.has(normalize(tag)))
  },
    [selectedTags, availableTags],
  )

  const filteredArticles = useMemo(
    () => articles && filterArticles(articles, { search, language, tags }),
    [articles, search, language, tags],
  )

  return {
    filteredArticles,
    availableTags,
    filtersProps: {
      search,
      onSearchChange: setSearch,
      language,
      onLanguageChange: setLanguage,
      tags,
      onTagsChange: (newTags: string[]) =>
        setSelectedTags((previous) => [
          ...previous.filter(
            (tag) => !availableTags.some((a) => normalize(a) === normalize(tag)),
          ),
          ...newTags,
        ]),
    },
  }
}