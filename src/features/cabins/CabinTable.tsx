import { Spinner, Table } from "@cassini-ui/react";
import { useCabins } from "./useCabins";
import CabinRow from "./CabinRow";
import { useSearchParams } from "react-router";
import type { Cabin } from "../../types/types";
import Empty from "../../ui/Empty";

type SortableValue = string | number | boolean | Date | null | undefined;

/******************** */

function sortByField<T extends { [K in keyof T]: SortableValue }>(
  items: readonly T[],
  sortBy: string,
  fallback = "name-asc",
): T[] {
  const [rawField, direction] = (sortBy || fallback).split("-");
  const field = rawField as keyof T;
  const modifier = direction === "desc" ? -1 : 1;

  return [...items].sort((a, b) => {
    const valA = a[field];
    const valB = b[field];

    if (typeof valA === "number" && typeof valB === "number") {
      return (valA - valB) * modifier;
    }

    if (valA instanceof Date && valB instanceof Date) {
      return (valA.getTime() - valB.getTime()) * modifier;
    }

    return String(valA ?? "").localeCompare(String(valB ?? "")) * modifier;
  });
}

export default function CabinTable() {
  const { isPending, cabins } = useCabins();
  const [searchParams] = useSearchParams();

  if (isPending)
    return (
      <Spinner
        size={"xl"}
        className="mx-auto my-12 block"
        aria-label={"Loading Cabins"}
      />
    );

  if (!cabins.length) return <Empty resourceName="bookings" />;

  /* Filter  */
  const filterValue = searchParams.get("discount") || "all";
  let filteredData: Cabin[] = [];

  if (filterValue === "all") filteredData = cabins;
  if (filterValue === "no-discount") {
    filteredData = cabins.filter((cabin) => cabin.discount === 0);
  }
  if (filterValue === "with-discount") {
    filteredData = cabins.filter((cabin) => cabin.discount > 0);
  }

  /* Sort  */
  const sortedData = sortByField(
    filteredData,
    searchParams.get("sortBy") ?? "name-asc",
    "name-asc",
  );

  return (
    <>
      <Table className={`w-full border-collapse text-sm`} hoverable={true}>
        <Table.Header
          className={`border-b border-(--color-grey-100) bg-(--color-grey-50) text-xs font-semibold uppercase tracking-wide text-(--color-grey-600) `}
        >
          <Table.Row className="hover:bg-(--color-grey-50)/50 ">
            <Table.Head
              className="w-18 px-6 py-4 text-left"
              align="center"
            ></Table.Head>
            <Table.Head className="w-[20%] px-6 py-4 text-left" align="center">
              Cabin
            </Table.Head>
            <Table.Head className="w-[30%] px-6 py-4 text-left" align="center">
              Capacity
            </Table.Head>
            <Table.Head className="w-[15%] px-6 py-4 text-left" align="center">
              Price
            </Table.Head>
            <Table.Head className="w-[15%] px-6 py-4 text-left" align="center">
              Discount
            </Table.Head>
            <Table.Head
              className="w-min px-6 py-4 text-left"
              align="right"
            ></Table.Head>
          </Table.Row>
        </Table.Header>

        <Table.Body className={"divide-y divide-(--color-grey-100)"}>
          {!sortedData.length ? (
            <Table.Row>
              <Table.Cell
                colSpan={6}
                className="py-12 text-center text-(--color-grey-500)"
              >
                No Data to show at the moment
              </Table.Cell>
            </Table.Row>
          ) : (
            sortedData.map((cabin) => <CabinRow key={cabin.id} cabin={cabin} />)
          )}
        </Table.Body>
      </Table>
    </>
  );
}
