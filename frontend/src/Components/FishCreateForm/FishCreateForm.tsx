import FormRow from '../Form/FormRow'
import FormBase from '../Form/FormBase'
import { useFishCreateForm } from './useFishCreateForm'
import { useOpenModal } from '../Modal/useOpenModal'
import { useEffect } from 'react'
import BaseModal from '../Modal/BaseModal'
import { fishCreateSchema } from '../../api/fish/fishCreateSchema'

export default function FishCreateForm() {
  const { form, mutation } = useFishCreateForm()
  const { open, handleOpen, handleClose } = useOpenModal()

  useEffect(() => {
    if (mutation.isError) {
      handleOpen()
    }
  }, [mutation.isError, handleOpen])

  return (
    <>   
      <FormBase form={form}>
        <FormRow>
          <form.AppField
            validators={{
              onChange: fishCreateSchema.shape.name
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
            validators={{
              onChange: fishCreateSchema.shape.minProtectionLength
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
              onChange: fishCreateSchema.shape.maxProtectionLength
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
            name='description'
            
            validators={{
              onChange: fishCreateSchema.shape.description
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
              onChange: fishCreateSchema.shape.appearance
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
              onChange: fishCreateSchema.shape.feedingPlaces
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
              onChange: fishCreateSchema.shape.preferences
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
              onChange: fishCreateSchema.shape.handling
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
            name='isEndangered'
            validators={{
              onChange: fishCreateSchema.shape.isEndangered
            }}

            children={(field) => (
              <field.CheckboxFormField
                label='Is endangered?'
              />
            )}
          />
        </FormRow>
      </FormBase>

      <BaseModal
        open={open}
        handleClose={handleClose}
        headerText='Error'
        bodyText={mutation.error?.message.split(', ')[1] ?? ''}
      />
    </>
  )
}
