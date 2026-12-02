import { useState } from "react";
import { Button, DropdownMenu, Modal, Table } from "grid-ui";
import {
  HiEllipsisVertical,
  HiPencil,
  HiSquare2Stack,
  HiTrash,
  HiXMark,
} from "react-icons/hi2";

import type { Cabin } from "../../types/types";
import { formatCurrency } from "../../utils/helpers";
import ConfirmDelete from "../../ui/ConfirmDelete";
import CreateCabinForm from "./CreateCabinForm";
import useDeleteCabin from "./useDeleteCabin";
import { useCreateCabin } from "./useCreateCabin";

interface CabinRowProps {
  cabin: Cabin;
}

type ActiveModal = "edit" | "delete" | null;

function CabinRow({ cabin }: CabinRowProps) {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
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

  const closeModal = () => setActiveModal(null);

  return (
    <Table.Row>
      <Table.Cell align="center" className="px-2">
        <img
          className="w-full object-cover object-center"
          src={image}
          alt={name}
        />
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
        {/* 1. Row Action Menu */}
        <DropdownMenu>
          <DropdownMenu.Trigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              className="p-2"
              aria-label={`Actions for cabin ${name}`}
            >
              <HiEllipsisVertical />
            </Button>
          </DropdownMenu.Trigger>

          <DropdownMenu.Content size="sm" align="center">
            <DropdownMenu.Label>Cabin {name}</DropdownMenu.Label>

            <DropdownMenu.Item disabled={isCreating} onClick={handleDuplicate}>
              <HiSquare2Stack />
              <span>Duplicate</span>
            </DropdownMenu.Item>

            <DropdownMenu.Item onClick={() => setActiveModal("edit")}>
              <HiPencil />
              <span>Edit</span>
            </DropdownMenu.Item>

            <DropdownMenu.Separator />

            <DropdownMenu.Item
              variant="destructive"
              onClick={() => setActiveModal("delete")}
            >
              <HiTrash />
              <span>Delete</span>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>

        {/* 2. Edit Modal (sibling, controlled by activeModal) */}
        <Modal
          open={activeModal === "edit"}
          onOpenChange={(isOpen) => !isOpen && closeModal()}
        >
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
              <CreateCabinForm cabinToEdit={cabin} onCloseModal={closeModal} />
            </Modal.Body>
          </Modal.Content>
        </Modal>

        {/* 3. Delete Modal (sibling, controlled by activeModal) */}
        <Modal
          open={activeModal === "delete"}
          onOpenChange={(isOpen) => !isOpen && closeModal()}
        >
          <Modal.Content variant="blur" size="lg">
            <Modal.Header>
              <Modal.Title>Delete Cabin {name}?</Modal.Title>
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
              <ConfirmDelete
                resourceName={name}
                onConfirm={() =>
                  deleteCabin(cabinId, { onSuccess: closeModal })
                }
                disabled={isDeleting}
                onCloseModal={closeModal}
              />
            </Modal.Body>
          </Modal.Content>
        </Modal>
      </Table.Cell>
    </Table.Row>
  );
}

export default CabinRow;
