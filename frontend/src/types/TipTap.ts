
export interface TiptapDocument {
  type: "doc";
  content: TiptapBlock[];
}

export type TiptapBlock =
  | TiptapParagraph
  | TiptapHeading
  | TiptapBulletList
  | TiptapOrderedList;

export interface TiptapParagraph {
  type: "paragraph";
  content?: TiptapInline[];
}

export interface TiptapHeading {
  type: "heading";
  attrs: {
    level: 1 | 2 | 3 | 4 | 5 | 6;
  };
  content: TiptapInline[];
}

export interface TiptapBulletList {
  type: "bulletList";
  content: TiptapListItem[];
}

export interface TiptapOrderedList {
  type: "orderedList";
  attrs?: {
    start?: number;
  };
  content: TiptapListItem[];
}

export interface TiptapListItem {
  type: "listItem";
  content: TiptapBlock[];
}

export interface TiptapText {
  type: "text";
  text: string;
  marks?: TiptapMark[];
}

export type TiptapInline = TiptapText;

export type TiptapMark =
  | TiptapBoldMark
  | TiptapItalicMark
  | TiptapUnderlineMark
  | TiptapStrikeMark
  | TiptapLinkMark;

export interface TiptapBoldMark {
  type: "bold";
}

export interface TiptapItalicMark {
  type: "italic";
}

export interface TiptapUnderlineMark {
  type: "underline";
}

export interface TiptapStrikeMark {
  type: "strike";
}

export interface TiptapLinkMark {
  type: "link";
  attrs: {
    href: string;
    target?: string | null;
    rel?: string | null;
    class?: string | null;
  };
}
