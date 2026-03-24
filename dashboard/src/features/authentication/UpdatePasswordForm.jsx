import { useForm } from "react-hook-form";
import { useCurrentUser } from "./useCurrentUser";
import { useUpdateUser } from "./useUpdateUser";

import Button from "../../ui/Button";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import Spinner from "../../ui/Spinner";

function UpdatePasswordForm() {
  const { user } = useCurrentUser(); // ✅ safe
  const { updateUserMutate, isUpdating } = useUpdateUser();

  const { register, handleSubmit, formState, getValues, reset } = useForm();
  const { errors } = formState;

  if (!user) return <Spinner />;

  const userId = user.id;

  function onSubmit({ password }) {
    if (!userId) return;

    updateUserMutate(
      {
        id: userId,
        formData: { password },
      },
      {
        onSuccess: () => {
          reset();
        },
      },
    );
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow
        label="New Password (min 8 characters)"
        error={errors?.password?.message}
      >
        <Input
          type="password"
          id="password"
          disabled={isUpdating}
          {...register("password", {
            required: "This field is required",
            minLength: {
              value: 8,
              message: "Password needs a minimum of 8 characters",
            },
          })}
        />
      </FormRow>

      <FormRow
        label="Confirm password"
        error={errors?.passwordConfirm?.message}
      >
        <Input
          type="password"
          id="passwordConfirm"
          disabled={isUpdating}
          {...register("passwordConfirm", {
            required: "This field is required",
            validate: (value) =>
              value === getValues().password || "Passwords need to match",
          })}
        />
      </FormRow>

      <FormRow>
        <Button
          onClick={reset}
          type="reset"
          sizes="medium"
          variations="secondary"
        >
          Cancel
        </Button>

        <Button sizes="medium" variations="primary" disabled={isUpdating}>
          Update password
        </Button>
      </FormRow>
    </Form>
  );
}

export default UpdatePasswordForm;
