import BookingTable from "../features/bookings/BookingTable";

function Bookings() {
  return (
    <>
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-semibold leading-snug">All bookings</h1>
        <p>TEST</p>
      </div>

      <BookingTable />
    </>
  );
}

export default Bookings;
