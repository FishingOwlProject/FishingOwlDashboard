import { Button } from '@mui/material'

import FormBase from '../Form/FormBase'
import FormRow from '../Form/FormRow'
import { withForm } from '../Form/form'
import { useOpenModal } from '../Modal/useOpenModal'

import EcoTipPreviewModal from './EcoTipPreviewModal'
import { defaultEcoTipValues } from './ecoTipFormTypes'

const languages = [
  {
    code: 'pl',
    heading: 'Wersja polska',
    titleLabel: 'Tytuł po polsku',
    descriptionLabel: 'Opis po polsku',
  },
  {
    code: 'en',
    heading: 'Wersja angielska',
    titleLabel: 'Tytuł po angielsku',
    descriptionLabel: 'Opis po angielsku',
  },
] as const

export const EcoTipForm = withForm({
  defaultValues: defaultEcoTipValues,

  props: {
    loading: false,
    buttonText: '',
  },

  render: function EcoTipFormFields({
    form,
    loading,
    buttonText,
  }) {
    const {
      open,
      handleOpen,
      handleClose,
    } = useOpenModal()

    return (
      <>
        <FormBase
          form={form}
          loading={loading}
          buttonText={buttonText}
          useMultipartFormData={false}
          cancelTo="/recipe"
        >
          {languages.map(({
            code,
            heading,
            titleLabel,
            descriptionLabel,
          }) => (
            <section key={code}>
              <h3>{heading}</h3>

              <FormRow>
                <form.AppField name={`${code}.title`}>
                  {(field) => (
                    <field.TextFormField
                      label={titleLabel}
                    />
                  )}
                </form.AppField>
              </FormRow>

              <div style={{ marginTop: 16 }}>
                <FormRow>
                  <form.AppField name={`${code}.description`}>
                    {(field) => (
                      <field.TextFormField
                        label={descriptionLabel}
                        multiline
                        minRows={6}
                      />
                    )}
                  </form.AppField>
                </FormRow>
              </div>
            </section>
          ))}

          <Button
            type="button"
            variant="outlined"
            onClick={handleOpen}
          >
            Podgląd w aplikacji mobilnej
          </Button>
        </FormBase>

        <form.Subscribe selector={(state) => state.values}>
          {(values) => (
            <EcoTipPreviewModal
              open={open}
              handleClose={handleClose}
              values={values}
            />
          )}
        </form.Subscribe>
      </>
    )
  },
})