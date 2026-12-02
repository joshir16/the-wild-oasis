import type { Cabin } from "../../types/types";

import { formatCurrency } from "../../utils/helpers";

import CreateCabinForm from "./CreateCabinForm";

import { Button, Modal, Table } from "grid-ui";

import { HiPencil, HiSquare2Stack, HiTrash, HiXMark } from "react-icons/hi2";
import useDeleteCabin from "./useDeleteCabin";
import { useCreateCabin } from "./useCreateCabin";
import ConfirmDelete from "../../ui/ConfirmDelete";

interface CabinRowProps {
  cabin: Cabin;
}

function CabinRow({ cabin }: CabinRowProps) {
  // const [showForm, setShowForm] = useState(false);
  const { isDeleting, deleteCabin } = useDeleteCabin();
  const { isCreating, createCabin } = useCreateCabin();

  const {
    name,
    id: cabinId,
    maxCapacity,
    regularPrice,
    discount,
    image,
    description,
  } = cabin;

  function handleDuplicate() {
    createCabin({
      name: `Copy of ${name}`,
      maxCapacity,
      regularPrice,
      discount,
      image,
      description,
    });
  }

  return (
    <>
      <Table.Row>
        <Table.Cell align="center" className="px-2">
          <img className="w-full object-cover object-center " src={image} />
        </Table.Cell>

        <Table.Cell className="font-semibold">{name}</Table.Cell>
        <Table.Cell>Fits up to {maxCapacity} guests</Table.Cell>
        <Table.Cell className="font-semibold">
          {formatCurrency(regularPrice)}
        </Table.Cell>
        <Table.Cell>
          {discount ? formatCurrency(discount) : <span>&mdash;</span>}
        </Table.Cell>

        <Table.Cell className="self-end">
          <div className="flex gap-2">
            <Button
              variant={"secondary"}
              size={"icon-sm"}
              disabled={isCreating}
              onClick={handleDuplicate}
            >
              <HiSquare2Stack />
            </Button>

            {/* 1. Edit Modal */}
            <Modal>
              <Modal.Trigger asChild>
                <Button
                  variant="secondary"
                  size="icon-sm"
                  aria-label="Edit cabin"
                >
                  <HiPencil />
                </Button>
              </Modal.Trigger>

              <Modal.Content variant="blur" size="xl">
                <Modal.Header>
                  <Modal.Title>Edit Cabin</Modal.Title>
                  <Modal.Close asChild>
                    <Button
                      variant="secondary"
                      size="icon-sm"
                      aria-label="Close modal"
                    >
                      <HiXMark />
                    </Button>
                  </Modal.Close>
                </Modal.Header>

                <Modal.Body>
                  <Modal.Consumer>
                    {({ close }) => (
                      <CreateCabinForm
                        cabinToEdit={cabin}
                        onCloseModal={close}
                      />
                    )}
                  </Modal.Consumer>
                </Modal.Body>
              </Modal.Content>
            </Modal>

            {/* 2. Delete Modal */}
            <Modal>
              <Modal.Trigger asChild>
                <Button
                  variant="danger"
                  size="icon-sm"
                  aria-label="Delete cabin"
                >
                  <HiTrash />
                </Button>
              </Modal.Trigger>

              <Modal.Content variant="blur" size="lg">
                <Modal.Header>
                  <Modal.Title>Delete Cabin {cabin.name}?</Modal.Title>
                  <Modal.Close asChild>
                    <Button
                      variant="secondary"
                      size="icon-sm"
                      aria-label="Close modal"
                    >
                      <HiXMark />
                    </Button>
                  </Modal.Close>
                </Modal.Header>

                <Modal.Body>
                  <Modal.Consumer>
                    {({ close }) => (
                      <ConfirmDelete
                        resourceName={name}
                        onConfirm={() =>
                          deleteCabin(cabinId, { onSuccess: close })
                        }
                        disabled={isDeleting}
                        onCloseModal={close}
                      />
                    )}
                  </Modal.Consumer>
                </Modal.Body>
              </Modal.Content>
            </Modal>
          </div>
        </Table.Cell>
      </Table.Row>
    </>
  );
}

export default CabinRow;
