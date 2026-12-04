import { Select } from "grid-ui";
import { useSearchParams } from "react-router";
import type { SortGroup } from "../features/cabins/CabinTableOperations";
import { Fragment } from "react";

type SortProps = {
  sortField: string;
  cabinSortOptions?: SortGroup[];
};

function SelectContainer({ sortField, cabinSortOptions = [] }: SortProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentSort = searchParams.get("sortBy") ?? "name-asc";

  function handleChange(value: string) {
    searchParams.set(sortField, value);
    setSearchParams(searchParams);
  }

  return (
    <div className="w-50">
      <Select defaultValue={currentSort}>
        <Select.Trigger size="sm">
          <Select.Value placeholder="Sort cabins by..." />
        </Select.Trigger>

        <Select.Content>
          {cabinSortOptions.map((group, index) => (
            <Fragment key={group.id}>
              <Select.Group>
                <Select.Label>{group.label}</Select.Label>
                {group.options.map((option) => (
                  <Select.Item
                    key={option.value}
                    size="sm"
                    value={option.value}
                    disabled={option.disabled}
                    onClick={() => handleChange(option.value)}
                  >
                    {option.icon}
                    <span>{option.label}</span>
                  </Select.Item>
                ))}
              </Select.Group>

              {index < cabinSortOptions.length - 1 && <Select.Separator />}
            </Fragment>
          ))}
        </Select.Content>
      </Select>
    </div>
  );
}

export default SelectContainer;
