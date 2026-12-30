
import { useEditor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Link from "@tiptap/extension-link"
import Underline from "@tiptap/extension-underline"

import {
  LinkBubbleMenu,
  LinkBubbleMenuHandler,
  MenuButtonBold,
  MenuButtonBulletedList,
  MenuButtonEditLink,
  MenuButtonItalic,
  MenuButtonOrderedList,
  MenuButtonStrikethrough,
  MenuButtonUnderline,
  MenuControlsContainer,
  MenuDivider,
  MenuSelectHeading,
  RichTextEditorProvider,
  RichTextField,
} from "mui-tiptap"

import type { TiptapDocument } from "../../../types/TipTap"

type TiptapContentEditorProps = {
  value: TiptapDocument
  onChange: (value: TiptapDocument) => void
  disabled?: boolean
}

export default function TiptapContentEditor({
  value,
  onChange,
}: TiptapContentEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        link: false,
        underline: false,
        blockquote: false,
        code: false,
        codeBlock: false,
        horizontalRule: false,
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        autolink: true,
        defaultProtocol: "https",
      }),
      LinkBubbleMenuHandler,
    ],

    content: value,
    shouldRerenderOnTransaction: true,

    onUpdate: ({ editor }) => {
      onChange(editor.getJSON() as TiptapDocument)
    },
  })

  if (!editor) {
    return null
  }

  return (
    <RichTextEditorProvider editor={editor}>
      <RichTextField
        controls={
          <MenuControlsContainer>
            <MenuSelectHeading />
            <MenuDivider />

            <MenuButtonBold />
            <MenuButtonItalic />
            <MenuButtonUnderline />
            <MenuButtonStrikethrough />

            <MenuDivider />

            <MenuButtonBulletedList />
            <MenuButtonOrderedList />

            <MenuDivider />

            <MenuButtonEditLink />
          </MenuControlsContainer>
        }
        sx={{
          border: "1px solid #475569",
          borderRadius: 2,
          overflow: "hidden",
          backgroundColor: "#29374B",

          "& .MuiTiptap-RichTextField-toolbar": {
            backgroundColor: "#1F2937",
            borderBottom: "1px solid #475569",
          },

          "& .MuiTiptap-RichTextContent-root": {
            backgroundColor: "#29374B",
            color: "#E5E7EB",
            minHeight: 350,
            padding: 2,
          },

          "& .ProseMirror": {
            color: "#E5E7EB",
            minHeight: 300,
            outline: "none",
          },

          "& .ProseMirror p": {
            color: "#E5E7EB",
          },

          "& .ProseMirror h1, & .ProseMirror h2, & .ProseMirror h3": {
            color: "#F3F4F6",
          },

          "& .ProseMirror a": {
            color: "#7C9FFF",
          },

          "& .ProseMirror ul, & .ProseMirror ol": {
            color: "#E5E7EB",
          },
        }}
      />

      <LinkBubbleMenu />
    </RichTextEditorProvider>
  )
}
