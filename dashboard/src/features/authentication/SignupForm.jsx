import { useForm } from "react-hook-form";
import { useCreateAdmin } from "./useCreateAdmin";

import Button from "../../ui/Button";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";

function SignupForm() {
  const { createAdmin, isLoading } = useCreateAdmin();

  const { register, formState, getValues, handleSubmit } = useForm();
  const { errors } = formState;

  const onSubmit = (data) => {
    const formattedData = {
      name: data.fullName,
      userName: data.userName,
      email: data.email,
      password: data.password,
    };

    console.log(formattedData);

    createAdmin(formattedData);
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Full Name" error={errors?.fullName?.message}>
        <Input
          type="text"
          id="fullName"
          {...register("fullName", { required: "This filed is required" })}
        />
      </FormRow>

      <FormRow label="User Name" error={errors?.userName?.message}>
        <Input
          type="text"
          id="userName"
          {...register("userName", { required: "This filed is required" })}
        />
      </FormRow>

      <FormRow label="Email address" error={errors?.email?.message}>
        <Input
          type="email"
          id="email"
          {...register("email", {
            required: "This filed is required",
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: "Please provide a valid email",
            },
          })}
        />
      </FormRow>

      <FormRow
        label="Password (min 8 characters)"
        error={errors?.password?.message}
      >
        <Input
          type="password"
          id="password"
          {...register("password", {
            required: "This filed is required",
            minLength: {
              value: 8,
              message: "password needs a minimum of 8 characters",
            },
          })}
        />
      </FormRow>

      <FormRow label="Repeat password" error={errors?.passwordConfirm?.message}>
        <Input
          type="password"
          id="passwordConfirm"
          {...register("passwordConfirm", {
            required: "This filed is required",
            validate: (value) =>
              value === getValues().password || "Passwords need to match",
          })}
        />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button sizes="medium" variations="secondary" type="reset">
          Cancel
        </Button>
        <Button sizes="medium" variations="primary" disabled={isLoading}>
          Create new user
        </Button>
      </FormRow>
    </Form>
  );
}

export default SignupForm;
