import { z } from 'zod'

import type { TiptapDocument } from '../../types/TipTap'

export const articleCreateSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Tytuł artykułu jest wymagany.')
    .max(255, 'Tytuł może mieć maksymalnie 255 znaków.'),

  language: z.enum(['pl', 'en']),

  content: z.custom<TiptapDocument>(
    (value) =>
      typeof value === 'object' &&
      value !== null &&
      'type' in value &&
      value.type === 'doc' &&
      'content' in value &&
      Array.isArray(value.content),
    'Nieprawidłowa treść artykułu.',
  ),

  isPublished: z.boolean(),

  tags: z.array(
    z.string().trim().min(1)
  ),
})

export const articleUpdateSchema = articleCreateSchema.omit({
  isPublished: true,
})

export type ArticleCreateFormValues = z.infer<
  typeof articleCreateSchema
>

export type ArticleUpdateFormValues = z.infer<
  typeof articleUpdateSchema
>