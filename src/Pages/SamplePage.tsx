import { Container, Typography } from "@mui/material";
import MainContainer from "../Components/MainContainer/MainContainer";
import Form from "../Components/Form/Form";
import FormRow from "../Components/Form/FormRow";
import FormTextField from "../Components/Form/FormTextField";

export default function SamplePage() {
  return (
    <MainContainer>
      <Container>
        <Typography variant='h1'>
          Sample Page
        </Typography>
        <Form>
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
      </Container>
    </MainContainer>
  )
}