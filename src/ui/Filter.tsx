import { useSearchParams } from "react-router";
import { FilterButton } from "./FilterButton";

type FilterProps = {
  filterField: string;
  options: {
    value: string;
    label: string;
  }[];
};

export function Filter({ filterField, options }: FilterProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const curFilter = searchParams.get(filterField) || options[0].value;

  function handleClick(value: string) {
    searchParams.set(filterField, value);
    if (searchParams.get("page")) searchParams.set("page", "1");
    setSearchParams(searchParams);
  }

  return (
    <div className="flex gap-1 bg-(--color-grey-0) border border-(--color-grey-100) rounded-(--border-radius-sm) shadow-(--shadow-sm)">
      {options.map((option) => (
        <FilterButton
          key={option.value}
          active={curFilter === option.value}
          disabled={curFilter === option.value}
          onClick={() => handleClick(option.value)}
        >
          {option.label}
        </FilterButton>
      ))}
    </div>
  );
}
