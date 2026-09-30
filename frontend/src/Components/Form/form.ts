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
  },

  formComponents: {},
})
