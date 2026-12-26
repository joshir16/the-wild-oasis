import { useState, type SubmitEvent } from "react";
import { Button, Input } from "@cassini-ui/react";

import FormRow from "../../ui/FormRow";
import { useUser } from "./useUser";
import { useUpdateUser } from "./useUpdateUser";

function UpdateUserDataForm() {
  const { user } = useUser();

  const email = user?.email ?? "";
  const currentFullName =
    (user?.user_metadata?.fullName as string | undefined) ?? "";

  const [fullName, setFullName] = useState(currentFullName);
  const [avatar, setAvatar] = useState<File | null>(null);

  const { updateUser, isPending } = useUpdateUser();

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!fullName.trim()) return;

    updateUser(
      { fullName, avatar },
      {
        onSuccess: () => {
          setAvatar(null);
          e.currentTarget.reset();
        },
      },
    );
    console.log({ fullName, avatar });
  }

  function handleCancel() {
    setFullName(currentFullName);
    setAvatar(null);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-(--border-radius-md) border border-(--color-grey-100) bg-(--color-grey-0) px-10 py-6 text-sm"
    >
      <FormRow label="Email address">
        <Input id="email" type="email" value={email} disabled />
      </FormRow>

      <FormRow label="Full name">
        <Input
          id="fullName"
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          disabled={isPending}
        />
      </FormRow>

      <FormRow label="Avatar image">
        <input
          id="avatar"
          type="file"
          accept="image/*"
          disabled={isPending}
          onChange={(e) => setAvatar(e.target.files?.[0] ?? null)}
          className="text-sm rounded-(--border-radius-sm) file:mr-3 file:cursor-pointer file:rounded-(--border-radius-sm) file:border-0 file:bg-(--color-brand-600) file:px-3 file:py-2 file:font-medium file:text-(--color-brand-50) file:transition-colors hover:file:bg-(--color-brand-700) disabled:cursor-not-allowed disabled:opacity-50"
        />
      </FormRow>

      <FormRow>
        <Button
          type="reset"
          variant="secondary"
          disabled={isPending}
          onClick={handleCancel}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isPending}>
          Update account
        </Button>
      </FormRow>
    </form>
  );
}

export default UpdateUserDataForm;
