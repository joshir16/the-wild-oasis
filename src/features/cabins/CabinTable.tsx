import { Spinner, Table } from "grid-ui";
import { useCabins } from "./useCabins";
import CabinRow from "./CabinRow";

export default function CabinTable() {
  const { isPending, cabins } = useCabins();

  if (isPending)
    return (
      <Spinner className="mx-auto my-12 block" aria-label={"Loading Cabins"} />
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
              align="center"
            ></Table.Head>
          </Table.Row>
        </Table.Header>

        <Table.Body className={"divide-y divide-(--color-grey-100)"}>
          {cabins.map((cabin) => (
            <CabinRow key={cabin.id} cabin={cabin} />
          ))}
        </Table.Body>
      </Table>
    </>
  );
}
