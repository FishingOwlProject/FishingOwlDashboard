import Form from "../Form/Form";
import FormRow from "../Form/FormRow";
import FormTextField from "../Form/FormTextField";

export default function SamplePageForm() {
  const handleSubmit = () => {
    console.log('Form Submited')
  }
    
  return (
    <Form
      handleSubmit={handleSubmit}
    >
      <FormRow>
        <FormTextField
          id='field'
          label='Label field'
        />
      </FormRow>

      <FormRow>
        <FormTextField
          id='field-2'
          label='Field 2'
        />
        <FormTextField
          id='field-3'
          label='Field 3'
        />
      </FormRow>
    </Form>
  )
}