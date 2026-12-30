import { Stack, Typography } from '@mui/material'

import TiptapContentEditor from '../../../../../Components/Form/FormFields/RichTextFormField'
import FormBase from '../../../../../Components/Form/FormBase'
import CustomAlert from '../../../../../Components/Alerts/CustomAlert'

import type { ArticleUpdateRequest } from '../../../../../api/article/ArticleApiTypes'
import FormRow from '../../../../../Components/Form/FormRow'
import { useArticleUpdateForm } from './useArticleUpdateForm'
import ArticleTagsField from '../ArticleTagsField'

type ArticleFormProps = {
  defaultValues: ArticleUpdateRequest
  id: number
}

export default function ArticleUpdateForm({
  defaultValues,
  id,
}: ArticleFormProps) {
  const {
    content,
    setContent,
    tags,
    setTags,
    handleSubmit,
    mutation,
    alert,
  } = useArticleUpdateForm({
    id,
    defaultValues,
  })

  return (
    <>
      <FormBase
        onSubmit={handleSubmit}
        useMultipartFormData={false}
        buttonText="Zapisz artykuł"
        cancelTo="/articles"
        loading={mutation.isPending}
      >
        <Stack spacing={3}>
          <Typography variant="h6">
            Treść artykułu
          </Typography>

          <FormRow>
            <ArticleTagsField
              language={defaultValues.language}
              value={tags}
              onChange={setTags}
            />
          </FormRow>

          <FormRow>
            <TiptapContentEditor
              value={content}
              onChange={setContent}
            />
          </FormRow>
        </Stack>
      </FormBase>

      <CustomAlert {...alert} />
    </>
  )
}