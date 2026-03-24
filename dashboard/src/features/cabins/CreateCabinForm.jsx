import { useForm } from "react-hook-form";

import { useCreateCabin } from "./useCreateCabin";
import { useUpdateCabin } from "./useUpdateCabin";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import FormRow from "../../ui/FormRow";

function CreateCabinForm({ cabinToEdit = {}, onCloseModal }) {
  const { id: editId, ...editValues } = cabinToEdit;

  const isEditSession = Boolean(editId);
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: isEditSession ? editValues : {},
  });

  const { isCreating, createCabinMutate } = useCreateCabin();
  const { isUpdating, updateCabinMutate } = useUpdateCabin();

  const isWorking = isCreating || isUpdating;

  const onSubmit = (data) => {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (key === "image") {
        // file selected
        if (value?.[0] instanceof File) {
          formData.append("image", value[0]);
        }
        // existing URL (edit mode)
        else if (typeof value === "string") {
          formData.append("image", value);
        }
      } else if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    if (isEditSession) {
      updateCabinMutate(
        { id: editId, formData },
        {
          onSuccess: () => {
            reset();
            onCloseModal?.();
          },
        },
      );
    } else {
      createCabinMutate(formData, {
        onSuccess: () => {
          reset();
          onCloseModal?.();
        },
      });
    }
  };

  const onError = (errors) => {
    console.log(errors);
  };

  return (
    <Form
      onSubmit={handleSubmit(onSubmit, onError)}
      type={onCloseModal ? "modal" : "regular"}
    >
      {/* name */}
      <FormRow label="Cabin name" error={errors?.name?.message}>
        <Input
          type="text"
          id="name"
          {...register("name", {
            required: "Name is required",
            minLength: { value: 3, message: "Must be at least 3 characters " },
          })}
        />
      </FormRow>

      {/* max capacity */}
      <FormRow label="Maximum capacity" error={errors?.maxCapacity?.message}>
        <Input
          type="number"
          id="maxCapacity"
          disabled={isWorking}
          {...register("maxCapacity", {
            required: "Capacity is required",
            valueAsNumber: true,
            min: { value: 1, message: "Must be at least 1 " },
          })}
        />
      </FormRow>

      {/* Regular price */}
      <FormRow label="Regular price" error={errors?.regularPrice?.message}>
        <Input
          type="number"
          id="regularPrice"
          disabled={isWorking}
          {...register("regularPrice", {
            required: "Price is required",
            valueAsNumber: true,
            min: { value: 1, message: "Must be at least 1" },
          })}
        />
      </FormRow>

      <FormRow label="Discount" error={errors?.discount?.message}>
        <Input
          type="number"
          id="discount"
          defaultValue={0}
          disabled={isWorking}
          {...register("discount", {
            required: "Discount is required",
            valueAsNumber: true,
            min: { value: 0, message: "Must required" },
            validate: (value) =>
              value <= getValues().regularPrice ||
              "Discount should be less then Regular Price",
          })}
        />
      </FormRow>

      <FormRow
        label="Description for website"
        error={errors?.description?.message}
      >
        <Textarea
          type="number"
          id="description"
          defaultValue=""
          disabled={isWorking}
          {...register("description", {
            required: "Description is required",
            minLength: {
              value: 10,
              message: "Description must be at least 10 characters",
            },
          })}
        />
      </FormRow>

      <FormRow label="Cabin Photo" error={errors?.image?.message}>
        <FileInput
          id="image"
          accept="image/*"
          type="file"
          disabled={isWorking}
          {...register("image", {
            required: isEditSession ? false : "field is required",
          })}
        />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button
          sizes="medium"
          variations="secondary"
          type="reset"
          onClick={() => onCloseModal?.()}
        >
          Close
        </Button>

        <Button sizes="medium" variations="primary" disabled={isWorking}>
          {isCreating
            ? "Adding..."
            : isUpdating
              ? "Editing..."
              : isEditSession
                ? "Edit Cabin"
                : "Add Cabin"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
