import type { FocusEvent } from "react";
import { Input, Spinner } from "@cassini-ui/react";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import { useSettings } from "./useSettings";
import type { SettingsFormValues } from "../../types/types";
import { useUpdateSetting } from "./useUpdateSetting";

function UpdateSettingsForm() {
  const { isLoading, settings } = useSettings();
  const { isUpdating, updateSetting } = useUpdateSetting();

  if (isLoading)
    return (
      <Spinner
        size={"xl"}
        className="mx-auto my-12 block"
        aria-label={"Loading Settings"}
      />
    );

  const {
    minBookingLength,
    maxBookingLength,
    maxGuestPerBooking,
    breakfastPrice,
  }: Partial<SettingsFormValues> = settings ?? {};

  function handleUpdate(e: FocusEvent<HTMLInputElement>) {
    const { value, id, defaultValue } = e.target;

    if (!value || !id || defaultValue === value) return;

    updateSetting({ [id]: Number(value) });
  }

  return (
    <Form>
      <FormRow label="Minimum nights/booking">
        <Input
          type="number"
          id="minBookingLength"
          defaultValue={minBookingLength}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e)}
        />
      </FormRow>

      <FormRow label="Maximum nights/booking">
        <Input
          type="number"
          id="maxBookingLength"
          defaultValue={maxBookingLength}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e)}
        />
      </FormRow>

      <FormRow label="Maximum guests/booking">
        <Input
          type="number"
          id="maxGuestPerBooking"
          defaultValue={maxGuestPerBooking}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e)}
        />
      </FormRow>

      <FormRow label="Breakfast price">
        <Input
          type="number"
          id="breakfastPrice"
          defaultValue={breakfastPrice}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e)}
        />
      </FormRow>
    </Form>
  );
}

export default UpdateSettingsForm;
