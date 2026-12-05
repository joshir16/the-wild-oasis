import BookingTable from "../features/bookings/BookingTable";
import BookingTableOperations from "../features/bookings/BookingTableOperations";

function Bookings() {
  return (
    <>
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-semibold leading-snug">All bookings</h1>
        <BookingTableOperations />
      </div>

      <BookingTable />
    </>
  );
}

export default Bookings;
