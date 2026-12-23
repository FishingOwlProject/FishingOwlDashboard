import { Button, Box } from '@mui/material'

import { defaultProtectedCatchValues } from './protectedCatchFormTypes.ts'
import { withForm } from '../../../../../Components/Form/form.ts'
import BackgroundlessFormBase from '../../../../../Components/Form/BackgroundlessFormBase.tsx'
import FormRow from '../../../../../Components/Form/FormRow.tsx'
import { protectedCatchUpdateSchema } from '../../../../../api/protectedCatch/protectedCatchUpdateSchema.ts.ts'

export const ProtectedCatchForm = withForm({
  defaultValues: defaultProtectedCatchValues,

  props: {
    loading: false,
    onCancel: () => {},
  },

  render: ({ form, loading, onCancel }) => {
    return (
      <BackgroundlessFormBase
        loading={loading}
        onSubmit={(event) => {
          event.preventDefault()
          event.stopPropagation()
          void form.handleSubmit()
        }}
      >
        <FormRow>
          <form.AppField
            name="sectionTitle"
            validators={{
              onBlur: protectedCatchUpdateSchema.shape.sectionTitle,
            }}
            children={(field) => (
              <field.TextFormField
                label="Tytuł sekcji"
                required
              />
            )}
          />

          <form.AppField
            name="orderNumber"
            validators={{
              onBlur: protectedCatchUpdateSchema.shape.orderNumber,
            }}
            children={(field) => (
              <field.NumberFormField
                label="Kolejność"
              />
            )}
          />
        </FormRow>

        <FormRow>
          <form.AppField
            name="sectionContent"
            validators={{
              onBlur: protectedCatchUpdateSchema.shape.sectionContent,
            }}
            children={(field) => (
              <field.TextFormField
                label="Treść sekcji"
                required
                multiline
                minRows={8}
              />
            )}
          />
        </FormRow>

        <FormRow>
          <form.AppField
            name="isPublished"
            validators={{
              onBlur: protectedCatchUpdateSchema.shape.isPublished,
            }}
            children={(field) => (
              <field.CheckboxFormField
                label="Opublikuj sekcję"
              />
            )}
          />
        </FormRow>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 2,
            pt: 1,
          }}
        >
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
          >
            {loading ? 'Zapisywanie...' : 'Zapisz zmiany'}
          </Button>
          
          <Button
            type="button"
            variant="outlined"
            color="inherit"
            onClick={onCancel}
            disabled={loading}
          >
            Anuluj
          </Button>
        </Box>
      </BackgroundlessFormBase>
    )
  },
})