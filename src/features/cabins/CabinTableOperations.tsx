import { Filter } from "../../ui/Filter";
import SelectContainer from "../../ui/SelectContainer";
import {
  BsSortAlphaDown,
  BsSortAlphaUp,
  BsSortDown,
  BsSortDownAlt,
} from "react-icons/bs";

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

const cabinSortOptions: SortGroup[] = [
  {
    id: "name",
    label: "Name",
    options: [
      { value: "name-asc", label: "Name (A-Z)", icon: <BsSortAlphaDown /> },
      { value: "name-desc", label: "Name (Z-A)", icon: <BsSortAlphaUp /> },
    ],
  },
  {
    id: "price",
    label: "Price",
    options: [
      {
        value: "regularPrice-asc",
        label: "Price (Low First)",
        icon: <BsSortDownAlt />,
      },
      {
        value: "regularPrice-desc",
        label: "Price (High First)",
        icon: <BsSortDown />,
      },
    ],
  },
  {
    id: "capacity",
    label: "Capacity",
    options: [
      {
        value: "maxCapacity-asc",
        label: "Capacity (Low First)",
        disabled: true,
      },
      {
        value: "maxCapacity-desc",
        label: "Capacity (High First)",
        disabled: true,
      },
    ],
  },
];

export default function CabinTableOperations() {
  return (
    <div className="flex items-center gap-4">
      <Filter
        filterField={"discount"}
        options={[
          { value: "all", label: "All" },
          { value: "no-discount", label: "No Discount" },
          { value: "with-discount", label: "With Discount" },
        ]}
      />

      <SelectContainer
        sortField={"sortBy"}
        defaultValue="name-asc"
        sortOptions={[...cabinSortOptions]}
        placeHolder="Sort cabins by..."
      />
    </div>
  );
}
