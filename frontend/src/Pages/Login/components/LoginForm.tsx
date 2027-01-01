import FormBase from "../../../Components/Form/FormBase";
import FormRow from "../../../Components/Form/FormRow";
import { withForm } from "../../../Components/Form/form";
import { userLoginSchema } from "../../../api/user/userSchema";
import { defaultUserLoginValues } from "../userLoginTypes";

export const LoginForm =   withForm({
  defaultValues: defaultUserLoginValues,

  render: ({
    form: Form
  }) => {
    return (
      <FormBase
        useMultipartFormData={false}
        buttonText="Zaloguj się"
        form={Form}
      >
        <FormRow>
          <Form.AppField
            validators={{
              onBlur: userLoginSchema.shape.email
            }}
            name="email"
            children={(Field) => (
              <Field.TextFormField 
                label="Email"
                required
              />
            )}
          />
        </FormRow>
        
        <FormRow>
          <Form.AppField 
            validators={{
              onBlur: userLoginSchema.shape.password
            }}
            name="password"
            children={(Field) => (
              <Field.TextFormField 
                label="Hasło"
                type="password"
                required
              />
            )}
          />
        </FormRow>
      </FormBase>
    )
  }
})