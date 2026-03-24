import { useState, useEffect } from "react";
import { useCurrentUser } from "./useCurrentUser";
import { useUpdateUser } from "./useUpdateUser";

import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import Spinner from "../../ui/Spinner";

function UpdateUserDataForm() {
  const { user } = useCurrentUser();
  const { updateUserMutate, isUpdating } = useUpdateUser();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState(null);

  useEffect(() => {
    if (user) {
      setFullName(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

  if (!user) return <Spinner />;

  const userId = user?.id;

  function handleSubmit(e) {
    e.preventDefault();

    if (!userId) return;

    const formData = new FormData();
    formData.append("name", fullName);
    formData.append("email", email);

    if (avatar) {
      formData.append("avatar", avatar);
    }

    updateUserMutate(
      {
        id: userId,
        formData,
      },
      {
        onSuccess: () => {
          setAvatar(null); // reset file
        },
      },
    );
  }

  return (
    <Form onSubmit={handleSubmit}>
      <FormRow label="Email address">
        <Input
          type="email"
          value={email}
          disabled={isUpdating}
          onChange={(e) => setEmail(e.target.value)}
        />
      </FormRow>

      <FormRow label="Full name">
        <Input
          type="text"
          value={fullName}
          disabled={isUpdating}
          onChange={(e) => setFullName(e.target.value)}
          id="fullName"
        />
      </FormRow>

      <FormRow label="Avatar image">
        <FileInput
          id="avatar"
          accept="image/*"
          disabled={isUpdating}
          onChange={(e) => setAvatar(e.target.files[0])}
        />
      </FormRow>

      <FormRow>
        <Button
          type="reset"
          sizes="medium"
          variations="secondary"
          onClick={() => {
            setFullName(user.name);
            setEmail(user.email);
            setAvatar(null);
          }}
          disabled={isUpdating}
        >
          Cancel
        </Button>

        <Button sizes="medium" variations="primary" disabled={isUpdating}>
          Update account
        </Button>
      </FormRow>
    </Form>
  );
}

export default UpdateUserDataForm;
