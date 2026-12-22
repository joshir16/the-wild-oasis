import { Pagination, Spinner, Table } from "@cassini-ui/react";
import { useBookings } from "./useBookings";
import BookingRow from "./BookingRow";
import Empty from "../../ui/Empty";
import { useSearchParams } from "react-router";
import { PAGE_SIZE } from "../../utils/constant";

function BookingTable() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { isPending, bookings, count } = useBookings();

  const rawPage = Number(searchParams.get("page"));
  const pageCount = Math.max(1, Math.ceil((count ?? 0) / PAGE_SIZE));
  const currentPage =
    !Number.isInteger(rawPage) || rawPage < 1
      ? 1
      : Math.min(rawPage, pageCount);

  function handlePageChange(nextPage: number) {
    const clampedPage = Math.max(1, Math.min(nextPage, pageCount));
    const nextParams = new URLSearchParams(searchParams);

    if (clampedPage === 1) {
      nextParams.delete("page"); // optional: keeps URL clean on page 1
    } else {
      nextParams.set("page", String(clampedPage));
    }

    setSearchParams(nextParams);
  }

  if (isPending)
    return (
      <Spinner
        size={"xl"}
        className="mx-auto my-12 block"
        aria-label={"Loading Bookings"}
      />
    );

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

      <Table.Footer>
        <Table.Row>
          <Table.Cell colSpan={7} className="py-0">
            <Pagination
              totalItems={count ?? bookings.length}
              pageSize={PAGE_SIZE}
              page={currentPage}
              onPageChange={handlePageChange}
              hideOnSinglePage={true}
              size="sm"
            >
              <Pagination.Content justify="between" className="py-1">
                <Pagination.Info />
                <Pagination.Controls>
                  <Pagination.Previous>Previous</Pagination.Previous>
                  <Pagination.Next>Next</Pagination.Next>
                </Pagination.Controls>
              </Pagination.Content>
            </Pagination>
          </Table.Cell>
        </Table.Row>
      </Table.Footer>
    </Table>
  );
}

export default BookingTable;
