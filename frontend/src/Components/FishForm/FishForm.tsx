import FormRow from '../Form/FormRow'
import FormBase from '../Form/FormBase'
import { fishSchema } from '../../api/fish/fishSchema'
import { withForm } from '../Form/form'
import { defaultFishValues } from './fishFormTypes'

export const FishForm = withForm({
  defaultValues: defaultFishValues,
  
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
        <FormRow>
          <form.AppField
            validators={{
              onBlur: fishSchema.shape.name
            }}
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
            name='description'
            
            validators={{
              onBlur: fishSchema.shape.description
            }}
            
            children={(field) => (
              <field.TextFormField
                label='Description'
                required
                multiline
                minRows={4}
              />
            )}
          />
        </FormRow>

        <FormRow>
          <form.AppField
            name='appearance'
          
            validators={{
              onBlur: fishSchema.shape.appearance
            }}

            children={(field) => (
              <field.TextFormField
                label='Appearance'
                required
                multiline
                minRows={4}
              />
            )}
          />
        </FormRow>

        <FormRow>
          <form.AppField
            name='preferences'

            validators={{
              onBlur: fishSchema.shape.preferences
            }}

            children={(field) => (
              <field.TextFormField
                label='Preferences'
                required
                multiline
                minRows={4}
              />
            )}
          />
        </FormRow>

        <FormRow>
          <form.AppField
            name='feedingPlaces'          
            
            validators={{
              onBlur: fishSchema.shape.feedingPlaces
            }}

            children={(field) => (
              <field.TextFormField
                label='Feeding places'
                required
                multiline
                minRows={4}
              />
            )}
          />
        </FormRow>

        <FormRow>
          <form.AppField
            name='handling'
            
            validators={{
              onBlur: fishSchema.shape.handling
            }}
            
            children={(field) => (
              <field.TextFormField
                label='Handling'
                required
                multiline
                minRows={4}
              />
            )}
          />
        </FormRow>

        <FormRow>
          <form.AppField
            validators={{
              onBlur: fishSchema.shape.minProtectionLength
            }}
            name='minProtectionLength'
            children={(field) => (
              <field.NumberFormField
                label='Min Protection Length'
              />
            )}
          />

          <form.AppField
            name='maxProtectionLength'
            
            validators={{
              onBlur: fishSchema.shape.maxProtectionLength
            }}

            children={(field) => (
              <field.NumberFormField
                label='Max Protection Length'
              />
            )}
          />
        </FormRow>

        <FormRow>
          <form.AppField
            name='isEndangered'
            validators={{
              onBlur: fishSchema.shape.isEndangered
            }}

            children={(field) => (
              <field.CheckboxFormField
                label='Is endangered?'
              />
            )}
          />
        </FormRow>
      </FormBase>
    </>
  )
})