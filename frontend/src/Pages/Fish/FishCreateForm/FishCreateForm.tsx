import FormRow from '../../../Components/Form/FormRow'
import FormBase from '../../../Components/Form/FormBase'
import { useFishCreateForm } from './useFishCreateForm'
import { fishCreateSchema } from '../../../api/fish/fishCreateSchema'
import CustomAlert from '../../../Components/Alerts/CustomAlert'

export default function FishCreateForm() {
  const { form, mutation, alert } = useFishCreateForm()

  return (
    <>   
      <FormBase form={form} loading={mutation.isPending}>
        <FormRow>
          <form.AppField
            validators={{
              onBlur: fishCreateSchema.shape.name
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
              onBlur: fishCreateSchema.shape.description
            }}
            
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
          
            validators={{
              onBlur: fishCreateSchema.shape.appearance
            }}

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
            
            validators={{
              onBlur: fishCreateSchema.shape.feedingPlaces
            }}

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

            validators={{
              onBlur: fishCreateSchema.shape.preferences
            }}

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
            
            validators={{
              onBlur: fishCreateSchema.shape.handling
            }}
            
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
            validators={{
              onBlur: fishCreateSchema.shape.minProtectionLength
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
              onBlur: fishCreateSchema.shape.maxProtectionLength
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
              onBlur: fishCreateSchema.shape.isEndangered
            }}

            children={(field) => (
              <field.CheckboxFormField
                label='Is endangered?'
              />
            )}
          />
        </FormRow>
      </FormBase>

      <CustomAlert
        {...alert}
      />
    </>
  )
}
