import { Alert, Button } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { useOpenModal } from '../Modal/useOpenModal'
import RecipePreviewModal from './RecipePreviewModal'

import FormBase from '../Form/FormBase'
import FormRow from '../Form/FormRow'
import { withForm } from '../Form/form'
import RecipeSectionInput from './RecipeSectionInput'
import {
  defaultRecipeValues,
  recipeSectionFields,
} from './recipeFormTypes'
import { fetchFish } from '../../api/fish/fetchFish'

const sections = {
  fish: 'Ryby',
  ingredients: 'Składniki',
  preparation: 'Przygotowanie',
  how_to_use: 'Sposób użycia',
}

const languages = [
  { code: 'pl', heading: 'Wersja polska', nameLabel: 'Nazwa po polsku' },
  { code: 'en', heading: 'Wersja angielska', nameLabel: 'Nazwa po angielsku' },
] as const

function useRecipeFishOptions(language: 'pl' | 'en') {
  return useQuery({
    queryKey: ['recipe-fish-options', language],
    queryFn: async () => {
      const fish: { name: string }[] = await fetchFish(language)
      return [...new Set(fish.map(({ name }) => name))]
        .sort((first, second) => first.localeCompare(second, language))
    },
  })
}

export const RecipeForm = withForm({
  defaultValues: defaultRecipeValues,

  props: {
    loading: false,
    buttonText: '',
  },

  render: function RecipeFormFields({ form, loading, buttonText }) {
    const fishPl = useRecipeFishOptions('pl')
    const fishEn = useRecipeFishOptions('en')
    const { open, handleOpen, handleClose } = useOpenModal()

    return (
      <>
      <FormBase
        form={form}
        loading={loading}
        buttonText={buttonText}
        useMultipartFormData={false}
        cancelTo="/recipe"
      >
        {languages.map(({ code, heading, nameLabel }) => {
          const fishQuery = code === 'pl' ? fishPl : fishEn

          return (
            <section key={code}>
              <h3>{heading}</h3>

              <FormRow>
                <form.AppField name={`${code}.name`}>
                  {(field) => (
                    <field.TextFormField label={nameLabel} />
                  )}
                </form.AppField>
              </FormRow>

              {fishQuery.isError && (
                <Alert severity="warning">
                  Nie udało się pobrać gatunków ryb. Możesz wpisać nazwy w trybie tekstowym.
                </Alert>
              )}

              {recipeSectionFields.map((section) => (
                <div key={section} style={{ marginTop: 16 }}>
                  <form.Field name={`${code}.${section}`}>
                    {(field) => (
                      <RecipeSectionInput
                        label={sections[section]}
                        value={field.state.value}
                        onChange={(value) => field.handleChange(value)}
                        onBlur={() => field.handleBlur()}
                        options={section === 'fish' ? fishQuery.data ?? [] : undefined}
                      />
                    )}
                  </form.Field>
                </div>
              ))}
            </section>
          )
        })}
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
          <RecipePreviewModal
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