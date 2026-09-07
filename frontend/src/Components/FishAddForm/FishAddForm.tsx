import Form from "../Form/Form";
import FormRow from "../Form/FormRow";
import FormField from "../Form/FormField";
import { Checkbox, FormControlLabel, FormGroup } from "@mui/material";

const label = { slotProps: { input: { 'aria-label': 'Fish endangered checkbox' } } };

export default function FishAddForm() {
  return (
    <Form
      handleSubmit={() => console.log('submited')}
    >
      <FormRow>
        <FormField
          required
          id='name'
          label='Name'
          type='text'
        />
      </FormRow>

       <FormRow>
        <FormField
          id='min-protection-length'
          label='Min Protection Length'
        />

        <FormField
          id='max-protection-length'
          label='Max Protection Length'
        />
      </FormRow>

      <FormRow>
        <FormField
          required
          id='description'
          label='Description'
          multiline
          maxRows={4}
        />
      </FormRow>

      <FormRow>
        <FormField
          required
          id='appearance'
          label='Appearance'
          multiline
          maxRows={4}
        />
      </FormRow>
      
      <FormRow>
        <FormField
          required
          id='feeding-places'
          label='Feeding places'
          multiline
        />
      </FormRow>

      <FormRow>
        <FormField
          required
          id='preferences'
          label='Preferences'
          multiline
        />
      </FormRow>

      <FormRow>
        <FormField
          required
          id='handling'
          label='Handling'
          multiline
        />
      </FormRow>

      <FormRow>
        <FormGroup>
          <FormControlLabel
            required
            control={
              <Checkbox {...label} />
            }
            label='Is endangered?'
          />
        </FormGroup>
      </FormRow>
    </Form>
  )
}