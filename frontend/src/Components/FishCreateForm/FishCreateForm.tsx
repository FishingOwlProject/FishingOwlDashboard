import { useAppForm } from '../Form/form'

import FormRow from '../Form/FormRow'
import FormBase from '../Form/FormBase'
import { fishCreateSchema } from '../../zodSchemas/fishCreateSchema'

export default function FishCreateForm() {
  const form = useAppForm({
    defaultValues: {
      name: '',
      minProtectionLength: 0,
      maxProtectionLength: 0,
      description: '',
      appearance: '',
      feedingPlaces: '',
      preferences: '',
      handling: '',
      isEndangered: false,
    },

    validators: {
      onSubmit: fishCreateSchema,
    },

    onSubmit: async ({ value }) => {
      console.log(value)
    },
  })

  return (
    <FormBase form={form}>
      <FormRow>
        <form.AppField
          name='name'
          children={(field) => (
            <field.TextFormField
              label='Name'
              required
            />
          )}
        />
      </FormRow>

      <FormRow>
        <form.AppField
          name='minProtectionLength'
          children={(field) => (
            <field.NumberFormField
              label='Min Protection Length'
            />
          )}
        />

        <form.AppField
          name='maxProtectionLength'
          children={(field) => (
            <field.NumberFormField
              label='Max Protection Length'
            />
          )}
        />
      </FormRow>

      <FormRow>
        <form.AppField
          name='description'
          children={(field) => (
            <field.TextFormField
              label='Description'
              required
              multiline
              maxRows={4}
            />
          )}
        />
      </FormRow>

      <FormRow>
        <form.AppField
          name='appearance'
          children={(field) => (
            <field.TextFormField
              label='Appearance'
              required
              multiline
              maxRows={4}
            />
          )}
        />
      </FormRow>

      <FormRow>
        <form.AppField
          name='feedingPlaces'
          children={(field) => (
            <field.TextFormField
              label='Feeding places'
              required
              multiline
            />
          )}
        />
      </FormRow>

      <FormRow>
        <form.AppField
          name='preferences'
          children={(field) => (
            <field.TextFormField
              label='Preferences'
              required
              multiline
            />
          )}
        />
      </FormRow>

      <FormRow>
        <form.AppField
          name='handling'
          children={(field) => (
            <field.TextFormField
              label='Handling'
              required
              multiline
            />
          )}
        />
      </FormRow>

      <FormRow>
        <form.AppField
          name='isEndangered'
          children={(field) => (
            <field.CheckboxFormField
              label='Is endangered?'
            />
          )}
        />
      </FormRow>
    </FormBase>
  )
}
