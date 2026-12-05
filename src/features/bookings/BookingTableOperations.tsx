import {
  BsSortAlphaDown,
  BsSortAlphaUp,
  BsSortDown,
  BsSortDownAlt,
} from "react-icons/bs";
import { Filter } from "../../ui/Filter";
import SelectContainer from "../../ui/SelectContainer";

export type SortOption = {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
};

export type SortGroup = {
  id: string;
  label: string;
  options: SortOption[];
};

const bookingSortOptions: SortGroup[] = [
  {
    id: "dates",
    label: "Dates",
    options: [
      {
        value: "startDate-asc",
        label: "Date (earlier first)",
        icon: <BsSortAlphaDown />,
      },
      {
        value: "startDate-desc",
        label: "Date (recent first)",
        icon: <BsSortAlphaUp />,
      },
    ],
  },
  {
    id: "price",
    label: "Price",
    options: [
      {
        value: "totalPrice-asc",
        label: "Total Amount (Low First)",
        icon: <BsSortDownAlt />,
      },
      {
        value: "totalPrice-desc",
        label: "Total Amount (High First)",
        icon: <BsSortDown />,
      },
    ],
  },
];

export default function BookingTableOperations() {
  return (
    <div className="flex items-center gap-4">
      <Filter
        filterField={"status"}
        options={[
          { value: "all", label: "All" },
          { value: "checked-in", label: "Checked In" },
          { value: "checked-out", label: "Checked Out" },
          { value: "unconfirmed", label: "Unconfirmed" },
        ]}
      />

      <SelectContainer
        defaultValue=""
        sortField={"sortBy"}
        placeHolder="Sort bookings by..."
        sortOptions={[...bookingSortOptions]}
      />
    </div>
  );
}
