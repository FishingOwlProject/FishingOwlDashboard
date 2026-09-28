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
import RadioButtonsGroup from './FormFields/RadioButtonsGroup'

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
    RadioButtonsGroup
  },

  formComponents: {},
})
