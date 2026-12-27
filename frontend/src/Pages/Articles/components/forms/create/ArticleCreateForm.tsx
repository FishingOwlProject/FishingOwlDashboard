import {
  Stack,
  Typography,
  TextField,
  MenuItem,
  FormControlLabel,
  Switch,
} from '@mui/material'
import FormBase from '../../../../../Components/Form/FormBase'
import FormRow from '../../../../../Components/Form/FormRow'
import TiptapContentEditor from '../../../../../Components/Form/FormFields/RichTextFormField'
import { useArticleCreateForm } from './useArticleCreateForm'
import CustomAlert from '../../../../../Components/Alerts/CustomAlert'
import type { ArticleLanguage } from '../../../../../api/article/ArticleApiTypes'
import ArticleTagsField from '../ArticleTagsField'

export default function ArticleCreateForm() {
  const {
    form,
    mutation,
    alert,
  } = useArticleCreateForm()

  return (
    <>
      <FormBase
        form={form}
        useMultipartFormData={false}
        buttonText="Utwórz artykuł"
        loading={mutation.isPending}
      >
        <Stack spacing={3}>
          <Typography variant="h6">
            Informacje o artykule
          </Typography>

          <FormRow>
            <form.Field name="title">
              {(field) => (
                <TextField
                  fullWidth
                  label="Tytuł artykułu"
                  value={field.state.value}
                  onChange={(event) => {
                    field.handleChange(event.target.value)
                  }}
                  error={
                    field.state.meta.errors.length > 0
                  }
                  helperText={
                    field.state.meta.errors.join(', ')
                  }
                />
              )}
            </form.Field>
          </FormRow>

          <FormRow>
            <form.Field name="language">
              {(field) => (
                <TextField
                  select
                  fullWidth
                  label="Język artykułu"
                  value={field.state.value}
                  onChange={(event) => {
                    const language = event.target.value as ArticleLanguage

                    if (language !== field.state.value) {
                      field.handleChange(language)
                      form.setFieldValue('tags', [])
                    }
                  }}
                >
                  <MenuItem value="pl">Polski</MenuItem>
                  <MenuItem value="en">Angielski</MenuItem>
                </TextField>
              )}
            </form.Field>
          </FormRow>
          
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
            <form.Field name="isPublished">
              {(field) => (
                <FormControlLabel
                  control={
                    <Switch
                      checked={field.state.value}
                      onChange={(event) => {
                        field.handleChange(
                          event.target.checked,
                        )
                      }}
                    />
                  }
                  label="Opublikuj artykuł"
                />
              )}
            </form.Field>
          </FormRow>

          <Typography variant="h6">
            Treść artykułu
          </Typography>

          <FormRow>
            <form.Field name="content">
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