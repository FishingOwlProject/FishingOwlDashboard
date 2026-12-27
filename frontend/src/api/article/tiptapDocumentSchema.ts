
import { z } from "zod"
import type { TiptapBlock, TiptapBulletList, TiptapDocument, TiptapHeading, TiptapListItem, TiptapMark, TiptapOrderedList, TiptapParagraph, TiptapText } from "../../types/TipTap"



const tiptapBoldMarkSchema = z.object({
  type: z.literal("bold"),
})

const tiptapItalicMarkSchema = z.object({
  type: z.literal("italic"),
})

const tiptapUnderlineMarkSchema = z.object({
  type: z.literal("underline"),
})

const tiptapStrikeMarkSchema = z.object({
  type: z.literal("strike"),
})

const tiptapLinkMarkSchema = z.object({
  type: z.literal("link"),
  attrs: z.object({
    href: z.string().url("Invalid URL"),
    target: z.string().nullable().optional(),
    rel: z.string().nullable().optional(),
    class: z.string().nullable().optional(),
  }),
})

export const tiptapMarkSchema: z.ZodType<TiptapMark, TiptapMark> =
  z.union([
    tiptapBoldMarkSchema,
    tiptapItalicMarkSchema,
    tiptapUnderlineMarkSchema,
    tiptapStrikeMarkSchema,
    tiptapLinkMarkSchema,
  ])

// Inline content

export const tiptapTextSchema: z.ZodType<TiptapText, TiptapText> =
  z.object({
    type: z.literal("text"),
    text: z.string(),
    marks: z.array(tiptapMarkSchema).optional(),
  })

// Paragraph

export const tiptapParagraphSchema: z.ZodType<
  TiptapParagraph,
  TiptapParagraph
> = z.object({
  type: z.literal("paragraph"),
  content: z.array(tiptapTextSchema).optional(),
})

// Heading

export const tiptapHeadingSchema: z.ZodType<TiptapHeading, TiptapHeading> =
  z.object({
    type: z.literal("heading"),
    attrs: z.object({
      level: z.union([
        z.literal(1),
        z.literal(2),
        z.literal(3),
        z.literal(4),
        z.literal(5),
        z.literal(6),
      ]),
    }),
    content: z.array(tiptapTextSchema),
  })

// Recursive list structures

export const tiptapBlockSchema = z.lazy(() =>
  z.union([
    tiptapParagraphSchema,
    tiptapHeadingSchema,
    tiptapBulletListSchema,
    tiptapOrderedListSchema,
  ]),
) as z.ZodType<TiptapBlock>

export const tiptapListItemSchema = z.lazy(() =>
  z.object({
    type: z.literal("listItem"),
    content: z.array(tiptapBlockSchema),
  }),
) as z.ZodType<TiptapListItem>

// Bullet list

export const tiptapBulletListSchema: z.ZodType<TiptapBulletList> =
  z.object({
    type: z.literal("bulletList"),
    content: z.array(tiptapListItemSchema),
  })

// Ordered list

export const tiptapOrderedListSchema: z.ZodType<TiptapOrderedList> =
  z.object({
    type: z.literal("orderedList"),
    attrs: z.object({
      start: z.number().int().optional(),
    }).optional(),
    content: z.array(tiptapListItemSchema),
  })

// Document

export const tiptapDocumentSchema = z.object({
  type: z.literal("doc"),
  content: z.array(tiptapBlockSchema),
}) satisfies z.ZodType<TiptapDocument>