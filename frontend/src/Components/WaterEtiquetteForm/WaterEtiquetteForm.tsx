import {
  Box,
  Button,
} from '@mui/material'

import FormBase from '../Form/FormBase'
import FormRow from '../Form/FormRow'
import { withForm } from '../Form/form'
import { useOpenModal } from '../Modal/useOpenModal'

import WaterEtiquettePreviewModal from './WaterEtiquettePreviewModal'
import { defaultWaterEtiquetteValues } from './waterEtiquetteFormTypes'

import FormSection from '../Page/FormSection'
import LanguageChip from '../Page/LanguageChip'
import PageLayout from '../Page/PageLayout'
import { secondaryButtonSx } from '../Page/formStyles'

const languages = [
  {
    code: 'pl',
    heading: 'Wersja polska',
    description: 'Treść porady w języku polskim.',
    titleLabel: 'Tytuł po polsku',
    descriptionLabel: 'Opis po polsku',
  },
  {
    code: 'en',
    heading: 'Wersja angielska',
    description: 'Treść porady w języku angielskim.',
    titleLabel: 'Tytuł po angielsku',
    descriptionLabel: 'Opis po angielsku',
  },
] as const

export const WaterEtiquetteForm = withForm({
  defaultValues: defaultWaterEtiquetteValues,

  props: {
    loading: false,
    buttonText: '',
    isEditing: false,
  },

  render: function WaterEtiquetteFields({
    form,
    loading,
    buttonText,
    isEditing,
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
          cancelTo={isEditing ? '/waterEtiquette' : undefined}
          useMultipartFormData={false}
        >
          <PageLayout
            title={isEditing ? 'Edytuj poradę' : 'Nowa porada'}
            description="Uzupełnij treść porady w języku polskim i angielskim."
          >
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: 'minmax(0, 1fr)',
                  md: 'repeat(2, minmax(0, 1fr))',
                },
                gap: { xs: 2, lg: 3 },
                alignItems: 'start',
                width: '100%',
                minWidth: 0,
              }}
            >
              {languages.map(({
                code,
                heading,
                description,
                titleLabel,
                descriptionLabel,
              }) => (
                <FormSection
                  key={code}
                  title={heading}
                  description={description}
                  aside={<LanguageChip language={code} />}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 2.5,
                      minWidth: 0,
                    }}
                  >
                    <FormRow>
                      <form.AppField name={`${code}.title`}>
                        {(field) => (
                          <field.TextFormField
                            label={titleLabel}
                          />
                        )}
                      </form.AppField>
                    </FormRow>

                    <FormRow>
                      <form.AppField name={`${code}.description`}>
                        {(field) => (
                          <field.TextFormField
                            label={descriptionLabel}
                            multiline
                            minRows={8}
                          />
                        )}
                      </form.AppField>
                    </FormRow>
                  </Box>
                </FormSection>
              ))}
            </Box>


            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                pt: 1,
              }}
            >
              <Button
                type="button"
                variant="outlined"
                size="large"
                onClick={handleOpen}
                disabled={loading}
                sx={secondaryButtonSx}
              >
                Podgląd w aplikacji mobilnej
              </Button>
            </Box>
          </PageLayout>
        </FormBase>

        <form.Subscribe selector={(state) => state.values}>
          {(values) => (
            <WaterEtiquettePreviewModal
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
