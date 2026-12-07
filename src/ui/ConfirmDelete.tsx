import { Button } from "@cassini-ui/react";

type ConfirmDeleteProps = {
  resourceName: string;
  disabled: boolean;
  onConfirm: () => void;
  onCloseModal: () => void;
};

function ConfirmDelete({
  resourceName,
  onConfirm,
  disabled = false,
  onCloseModal,
}: ConfirmDeleteProps) {
  return (
    <div className="flex flex-col gap-6">
      <p className="text-(--color-grey-500) mb-6">
        Are you sure you want to delete this {resourceName} permanently? This
        action cannot be undone.
      </p>

      <div className="flex justify-end gap-6">
        <Button
          variant="secondary"
          disabled={disabled}
          onClick={() => onCloseModal()}
        >
          Cancel
        </Button>
        <Button
          variant="danger"
          disabled={disabled}
          onClick={() => onConfirm()}
        >
          Delete
        </Button>
      </div>
    </div>
  );
}

export default ConfirmDelete;
