import {
  Box,
  Button,
  Typography,
} from '@mui/material'

import FormBase from '../Form/FormBase'
import FormRow from '../Form/FormRow'
import { withForm } from '../Form/form'
import { useOpenModal } from '../Modal/useOpenModal'

import WaterEtiquettePreviewModal from './WaterEtiquettePreviewModal'
import { defaultWaterEtiquetteValues } from './waterEtiquetteFormTypes'

import { formSectionSx } from '../../formStyles'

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
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
              pb: 2,
            }}
          >
            <Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  letterSpacing: '-0.8px',
                  mb: 0.75,
                }}
              >
                {isEditing ? 'Edytuj poradę' : 'Nowa porada'}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Uzupełnij treść porady w języku polskim i angielskim.
              </Typography>
            </Box>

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
                <Box
                  key={code}
                  sx={formSectionSx}
                >
                  <Box sx={{ mb: 2.5 }}>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 750, mb: 0.5 }}
                    >
                      {heading}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      {description}
                    </Typography>
                  </Box>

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
                </Box>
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
                sx={{
                  borderRadius: 2,
                  px: 3,
                  py: 1.1,
                  fontWeight: 650,
                }}
              >
                Podgląd w aplikacji mobilnej
              </Button>
            </Box>
          </Box>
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
