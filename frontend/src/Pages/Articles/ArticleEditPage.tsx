import type { ArticleApiResponse } from '../../api/article/ArticleApiTypes'

import ArticleUpdateForm from './components/forms/update/ArticleUpdateForm'

export type ArticleEditPageProps = {
  article: ArticleApiResponse | undefined
}

export default function ArticleEditPage({
  article,
}: ArticleEditPageProps) {
  if (!article) {
    return <p>Nie znaleziono artykułu.</p>
  }

  return (
    <ArticleUpdateForm
      defaultValues={{
        content: article.content,
        language: article.language,
        title: article.title,
        tags: article.articleTags.map(
          (tag) => tag.name
        ),
      }}
      id={article.id}
    />
  )
}