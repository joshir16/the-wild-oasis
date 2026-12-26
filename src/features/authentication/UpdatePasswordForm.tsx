import { useForm } from "react-hook-form";
import { Button, Input } from "@cassini-ui/react";

import FormRow from "../../ui/FormRow";
import { useUpdateUser } from "./useUpdateUser";

type UpdatePasswordFormValues = {
  password: string;
  passwordConfirm: string;
};

function UpdatePasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    reset,
  } = useForm<UpdatePasswordFormValues>();

  const { updateUser, isPending } = useUpdateUser();

  function onSubmit({ password }: UpdatePasswordFormValues) {
    updateUser({ password }, { onSuccess: () => reset() });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-(--border-radius-md) border border-(--color-grey-100) bg-(--color-grey-0) px-10 py-6 text-sm"
    >
      <FormRow
        label="Password (min 8 characters)"
        error={errors.password?.message}
      >
        <Input
          type="password"
          id="password"
          autoComplete="new-password"
          disabled={isPending}
          {...register("password", {
            required: "This field is required",
            minLength: {
              value: 8,
              message: "Password needs a minimum of 8 characters",
            },
          })}
        />
      </FormRow>

      <FormRow label="Confirm password" error={errors.passwordConfirm?.message}>
        <Input
          type="password"
          id="passwordConfirm"
          autoComplete="new-password"
          disabled={isPending}
          {...register("passwordConfirm", {
            required: "This field is required",
            validate: (value) =>
              getValues().password === value || "Passwords need to match",
          })}
        />
      </FormRow>

      <FormRow>
        <Button
          type="reset"
          variant="secondary"
          disabled={isPending}
          onClick={() => reset()}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isPending}>
          Update password
        </Button>
      </FormRow>
    </form>
  );
}

export default UpdatePasswordForm;
