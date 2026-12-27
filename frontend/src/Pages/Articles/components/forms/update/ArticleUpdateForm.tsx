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
    form,
    mutation,
    alert,
  } = useArticleUpdateForm({
    id,
    defaultValues,
  })

  return (
    <>
      <FormBase
        form={form}
        useMultipartFormData={false}
        buttonText="Zapisz artykuł"
        loading={mutation.isPending}
      >
        <Stack spacing={3}>
          <Typography variant="h6">
            Treść artykułu
          </Typography>
          
          <FormRow>
            <form.Subscribe
               selector={(state) => state.values.language}
             >
               {(language) => (
                 <form.Field name="tags">
                   {(field) => (
                     <ArticleTagsField
                       language={language}
                       value={field.state.value}
                       onChange={field.handleChange}
                     />
                   )}
                 </form.Field>
               )}
             </form.Subscribe>
           </FormRow>
          
          <FormRow>
            <form.Field
              name="content"
            >
              {(field) => (
                <TiptapContentEditor
                  value={field.state.value}
                  onChange={field.handleChange}
                />
              )}
            </form.Field>
          </FormRow>
        </Stack>
      </FormBase>

      <CustomAlert {...alert} />
    </>
  )
}