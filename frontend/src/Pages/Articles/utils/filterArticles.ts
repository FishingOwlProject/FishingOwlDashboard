import type { ArticleApiResponse, ArticleLanguage } from "../../../api/article/ArticleApiTypes"

export type LanguageFilter = ArticleLanguage | "all"

export type ArticlesFiltersState = {
  search: string
  language: LanguageFilter
  tags: string[]
}

type ArticleTag = ArticleApiResponse["articleTags"][number]

// The only place that depends on the shape of a tag.
const getTagName = (articleTag: ArticleTag) => articleTag.name

export const normalize = (value: string) => value.trim().toLocaleLowerCase("pl")

const matchesLanguage = (
  article: ArticleApiResponse,
  language: LanguageFilter,
) => language === "all" || article.language === language

// Only tags used by at least one article in the given language.
export function getAvailableTags(
  articles: ArticleApiResponse[],
  language: LanguageFilter,
): string[] {
  const tagsByKey = new Map(
    articles
      .filter((article) => matchesLanguage(article, language))
      .flatMap((article) => article.articleTags.map(getTagName))
      .map((name) => [normalize(name), name]),
  )

  return [...tagsByKey.values()].sort((a, b) => a.localeCompare(b, "pl"))
}

export function filterArticles(
  articles: ArticleApiResponse[],
  { search, language, tags }: ArticlesFiltersState,
): ArticleApiResponse[] {
  const query = normalize(search)
  const selectedTags = tags.map(normalize)

  return articles.filter((article) => {
    const matchesSearch = normalize(article.title).includes(query)
    // An article matches if it has ANY of the selected tags.
    const matchesTags =
      selectedTags.length === 0 ||
      article.articleTags.some((articleTag) =>
        selectedTags.includes(normalize(getTagName(articleTag))),
      )

    return matchesLanguage(article, language) && matchesSearch && matchesTags
  })
}