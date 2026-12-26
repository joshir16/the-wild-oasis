import { useForm } from "react-hook-form";
import { Button, Input } from "@cassini-ui/react";
import FormRow from "../../ui/FormRow";
import { useSignup } from "./useSignup";
import type { SignupProps } from "../../services/apiAuth";

type SignupFormValues = {
  fullName: string;
  email: string;
  password: string;
  passwordConfirm: string;
};

function SignupForm() {
  const {
    register,
    formState: { errors },
    getValues,
    handleSubmit,
    reset,
  } = useForm<SignupFormValues>();

  const { signup, isPending } = useSignup();

  function onSubmit({ fullName, email, password }: SignupProps) {
    signup(
      { fullName, email, password },
      {
        onSettled: () => reset(),
      },
    );
    console.log({ fullName, email, password });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-(--border-radius-md) border border-(--color-grey-100) bg-(--color-grey-0) px-10 py-6 text-sm"
    >
      <FormRow label="Full name" error={errors.fullName?.message}>
        <Input
          type="text"
          id="fullName"
          autoComplete="name"
          disabled={isPending}
          {...register("fullName", {
            required: "This field is required",
          })}
        />
      </FormRow>

      <FormRow label="Email address" error={errors.email?.message}>
        <Input
          type="email"
          id="email"
          autoComplete="email"
          disabled={isPending}
          {...register("email", {
            required: "This field is required",
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: "Please provide a valid email address",
            },
          })}
        />
      </FormRow>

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

      <FormRow label="Repeat password" error={errors.passwordConfirm?.message}>
        <Input
          type="password"
          id="passwordConfirm"
          autoComplete="new-password"
          disabled={isPending}
          {...register("passwordConfirm", {
            required: "This field is required",
            validate: (value) =>
              value === getValues().password || "Passwords need to match",
          })}
        />
      </FormRow>

      <FormRow>
        <Button
          variant="secondary"
          type="reset"
          disabled={isPending}
          onClick={() => reset()}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isPending}>
          Create new user
        </Button>
      </FormRow>
    </form>
  );
}

export default SignupForm;
