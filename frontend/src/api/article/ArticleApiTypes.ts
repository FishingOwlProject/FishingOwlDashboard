import type { TiptapDocument } from '../../types/TipTap'

export type ArticleLanguage = 'pl' | 'en'

export type ArticleTagApiResponse = {
  id: number
  name: string
  language: ArticleLanguage
}

export type ArticleCreateRequest = {
  title: string
  language: ArticleLanguage
  content: TiptapDocument
  isPublished: boolean
  tags: string[]
}

export type ArticleUpdateRequest = {
  title: string
  language: ArticleLanguage
  content: TiptapDocument
  tags: string[]
}

export type ArticleApiResponse = {
  id: number
  title: string
  language: ArticleLanguage
  content: TiptapDocument
  isPublished: boolean
  createdAt: string
  modifiedAt: string | null
  articleTags: ArticleTagApiResponse[]
}