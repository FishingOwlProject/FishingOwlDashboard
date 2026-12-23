import {
  defaultProtectedCatchCreateValues,
  protectedCatchLanguageOptions,
} from './protectedCatchCreateFormTypes'
import { withForm } from '../../../../../Components/Form/form'
import FormBase from '../../../../../Components/Form/FormBase'
import FormRow from '../../../../../Components/Form/FormRow'
import { protectedCatchCreateSchema } from '../../../../../api/protectedCatch/protectedCatchCreateSchema'

export const ProtectedCatchCreateForm = withForm({
  defaultValues: defaultProtectedCatchCreateValues,

  props: {
    loading: false,
    onCancel: () => {},
  },

  render: ({ form, loading }) => {
    return (
      <FormBase
        useMultipartFormData={false}
        loading={loading}
        onSubmit={(event) => {
          event.preventDefault()
          event.stopPropagation()
          void form.handleSubmit()
        }}
      >
        <FormRow>
          <form.AppField
            name="language"
            validators={{
              onBlur: protectedCatchCreateSchema.shape.language,
            }}
            children={(field) => (
              <field.SelectFormField
                data={protectedCatchLanguageOptions}
                label="Wybierz język"
                fullWidth
                required
              />
            )}
          />
        </FormRow>

        <FormRow>
          <form.AppField
            name="sectionTitle"
            validators={{
              onBlur: protectedCatchCreateSchema.shape.sectionTitle,
            }}
            children={(field) => (
              <field.TextFormField
                label="Tytuł sekcji"
                required
              />
            )}
          />
        </FormRow>

        <FormRow>
          <form.AppField
            name="sectionContent"
            validators={{
              onBlur: protectedCatchCreateSchema.shape.sectionContent,
            }}
            children={(field) => (
              <field.TextFormField
                label="Treść sekcji"
                multiline
                minRows={8}
                required
              />
            )}
          />
        </FormRow>

        <FormRow>
          <form.AppField
            name="isPublished"
            validators={{
              onBlur: protectedCatchCreateSchema.shape.isPublished,
            }}
            children={(field) => (
              <field.CheckboxFormField
                label="Opublikuj sekcję"
              />
            )}
          />
        </FormRow>
      </FormBase>
    )
  },
})