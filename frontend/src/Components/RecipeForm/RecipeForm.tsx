import FormRow from '../Form/FormRow'
import FormBase from '../Form/FormBase'
import { withForm } from '../Form/form'
import { defaultRecipeValues } from './recipeFormTypes'

export const RecipeForm = withForm({
  defaultValues: defaultRecipeValues,

  props: {
    loading: false,
    buttonText: '',
  },

  render: ({
    form,
    loading,
    buttonText,
  }) => (
    <>
      <FormBase
        form={form}
        loading={loading}
        buttonText={buttonText}
      >
        <h3>Wersja polska</h3>

        <FormRow>
          <form.AppField
            name='pl.name'
            children={(field) => (
              <field.TextFormField
                label='Nazwa po polsku'
                required
              />
            )}
          />
        </FormRow>

        <FormRow>
          <form.AppField
            name='pl.content'
            children={(field) => (
              <field.TextFormField
                label='Opis po polsku'
                required
                multiline
                minRows={6}
              />
            )}
          />
        </FormRow>

        <h3>Wersja angielska</h3>

        <FormRow>
          <form.AppField
            name='en.name'
            children={(field) => (
              <field.TextFormField
                label='Nazwa po angielsku'
                required
              />
            )}
          />
        </FormRow>

        <FormRow>
          <form.AppField
            name='en.content'
            children={(field) => (
              <field.TextFormField
                label='Opis po Angielsku'
                required
                multiline
                minRows={6}
              />
            )}
          />
        </FormRow>
      </FormBase>
    </>
  ),
})