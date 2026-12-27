import TiptapContentEditor from '../../../../Components/Form/FormFields/RichTextFormField'
import type { TiptapDocument } from '../../../../types/TipTap'

type ArticleContentFieldProps = {
  value: TiptapDocument
  onChange: (value: TiptapDocument) => void
}

export default function ArticleContentField({
  value,
  onChange,
}: ArticleContentFieldProps) {
  return (
    <TiptapContentEditor
      value={value}
      onChange={onChange}
    />
  )
}