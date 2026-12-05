import { Spinner, Table } from "grid-ui";
import { useBookings } from "./useBookings";
import BookingRow from "./BookingRow";
import Empty from "../../ui/Empty";

function BookingTable() {
  const { isPending, bookings } = useBookings();

  if (isPending)
    return (
      <Spinner
        className="mx-auto my-12 block"
        aria-label={"Loading Bookings"}
      />
    );

  console.log(bookings);

  if (!bookings.length) return <Empty resourceName="bookings" />;

  return (
    <Table className={`w-full border-collapse text-sm`} hoverable={true}>
      <Table.Header
        className={`border-b border-(--color-grey-100) bg-(--color-grey-50) text-xs font-semibold uppercase tracking-wide text-(--color-grey-600) `}
      >
        <Table.Row className="hover:bg-(--color-grey-50)/50 ">
          <Table.Head className="w-[8%] px-6 py-4 text-left" align="center">
            Id
          </Table.Head>
          <Table.Head className="w-[10%] px-6 py-4 text-left" align="center">
            Cabin
          </Table.Head>
          <Table.Head className="w-[28%] px-6 py-4 text-left" align="center">
            Guest
          </Table.Head>
          <Table.Head className="w-[30%] px-6 py-4 text-left" align="center">
            Dates
          </Table.Head>
          <Table.Head className="w-[15%] px-6 py-4 text-left" align="center">
            Status
          </Table.Head>
          <Table.Head className="w-[10%] px-6 py-4 text-left" align="center">
            Amount
          </Table.Head>
          <Table.Head
            className="w-min px-6 py-4 text-left"
            align="right"
          ></Table.Head>
        </Table.Row>
      </Table.Header>

      <Table.Body className={"divide-y divide-(--color-grey-100)"}>
        {!bookings.length ? (
          <Table.Row>
            <Table.Cell
              colSpan={6}
              className="py-12 text-center text-(--color-grey-500)"
            >
              No Data to show at the moment
            </Table.Cell>
          </Table.Row>
        ) : (
          bookings.map((booking) => (
            <BookingRow booking={booking} key={booking.id} />
          ))
        )}
      </Table.Body>
    </Table>
  );
}

export default BookingTable;
