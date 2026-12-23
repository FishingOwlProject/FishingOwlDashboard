
import Button from '@mui/material/Button'

import FormRow from '../Form/FormRow'
import FormBase from '../Form/FormBase'

import { withForm } from '../Form/form'
import { defaultFishValues } from './fishFormTypes'
import { Language } from '../../hooks/useLanguage'
import { useOpenModal } from '../Modal/useOpenModal'
import FishPreviewModal from '../../Pages/Fish/components/Preview/FishPreviewModal'
import { lightColors } from '../../types/PreviewAppColors'
import { fishSchema } from '../../Api/fish/fishSchema'

export const languageLabels = [
  {
    value: Language.PL,
    label: 'Polski',
  },
  {
    value: Language.EN,
    label: 'Angielski',
  },
]

export const selectLanguageLabels = (languages: Language[]) => {
  if (!languages || languages.length === 0) {
    return languageLabels
  }

  return languageLabels.filter((language) =>
    languages.includes(language.value)
  )
}

export const FishForm = withForm({
  defaultValues: defaultFishValues,

  props: {
    loading: false,
    buttonText: '',
    languages: languageLabels,
  },

  render: ({
    form,
    loading,
    buttonText,
    languages,
  }) => {
    const {
      open,
      handleOpen,
      handleClose,
    } = useOpenModal()

    return (
      <>
        <FormBase
          useMultipartFormData
          form={form}
          loading={loading}
          buttonText={buttonText}
        >
          {languages.length > 0 && (
            <FormRow>
              <form.AppField
                validators={{
                  onBlur: fishSchema.shape.language,
                }}
                name="language"
                children={(field) => (
                  <field.SelectFormField
                    data={languages}
                    label="Wybierz język"
                    fullWidth
                    required
                  />
                )}
              />
            </FormRow>
          )}

          <FormRow>
            <form.AppField
              validators={{
                onBlur: fishSchema.shape.name,
              }}
              name="name"
              children={(field) => (
                <field.TextFormField
                  label="Nazwa"
                  required
                />
              )}
            />
          </FormRow>

          <FormRow>
            <form.AppField
              name="description"
              validators={{
                onBlur: fishSchema.shape.description,
              }}
              children={(field) => (
                <field.TextFormField
                  label="Opis"
                  required
                  multiline
                  minRows={4}
                />
              )}
            />
          </FormRow>

          <FormRow>
            <form.AppField
              name="appearance"
              validators={{
                onBlur: fishSchema.shape.appearance,
              }}
              children={(field) => (
                <field.TextFormField
                  label="Wygląd"
                  required
                  multiline
                  minRows={4}
                />
              )}
            />
          </FormRow>

          <FormRow>
            <form.AppField
              name="preferences"
              validators={{
                onBlur: fishSchema.shape.preferences,
              }}
              children={(field) => (
                <field.TextFormField
                  label="Preferencje"
                  required
                  multiline
                  minRows={4}
                />
              )}
            />
          </FormRow>

          <FormRow>
            <form.AppField
              name="feedingPlaces"
              validators={{
                onBlur: fishSchema.shape.feedingPlaces,
              }}
              children={(field) => (
                <field.TextFormField
                  label="Miejsca żerowania"
                  required
                  multiline
                  minRows={4}
                />
              )}
            />
          </FormRow>

          <FormRow>
            <form.AppField
              name="handling"
              validators={{
                onBlur: fishSchema.shape.handling,
              }}
              children={(field) => (
                <field.TextFormField
                  label="Postępowanie z rybą"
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
                onBlur: fishSchema.shape.minProtectionLength,
              }}
              name="minProtectionLength"
              children={(field) => (
                <field.NumberFormField
                  label="Min. wymiar ochronny"
                />
              )}
            />

            <form.AppField
              name="maxProtectionLength"
              validators={{
                onBlur: fishSchema.shape.maxProtectionLength,
              }}
              children={(field) => (
                <field.NumberFormField
                  label="Maks. wymiar ochronny"
                />
              )}
            />
          </FormRow>
          
          <FormRow>
            <form.AppField
              name='image_file'
              validators={{
                onBlur: fishSchema.shape.image_file
              }}
              children={(field) => (
                <field.FileFormField
                  text='Dodaj zdjęcie ryby'
                  multiple={false}
                />
              )}
            />
          </FormRow>

          <Button
            type="button"
            variant="outlined"
            onClick={handleOpen}
          >
            Podgląd w aplikacji mobilnej
          </Button>
        </FormBase>

        <form.Subscribe
          selector={(state) => state.values}
        >
          {(values) => (
            <FishPreviewModal
              open={open}
              handleClose={handleClose}
              fish={values}
              colors={lightColors}
            />
          )}
        </form.Subscribe>
      </>
    )
  },
})
