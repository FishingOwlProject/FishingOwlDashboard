import {
  createFormHook,
} from '@tanstack/react-form'

import {
  fieldContext,
  formContext,
} from './form-context'
import TextFormField from './FormFields/TextFormField'
import NumberFormField from './FormFields/NumberFormField'
import CheckboxFormField from './FormFields/CheckboxFormField'
import SelectFormField from './FormFields/SelectFormField'

export const {
  useAppForm,
  withForm,
} = createFormHook({
  fieldContext,
  formContext,

  fieldComponents: {
    TextFormField,
    NumberFormField,
    CheckboxFormField,
    SelectFormField
  },

  formComponents: {},
})
