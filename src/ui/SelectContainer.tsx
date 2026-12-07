import { Select } from "@cassini-ui/react";
import { useSearchParams } from "react-router";
import type { SortGroup } from "../features/cabins/CabinTableOperations";
import { Fragment } from "react";

type SortProps = {
  sortField: string;
  defaultValue?: string;
  placeHolder?: string;
  sortOptions?: SortGroup[];
};

function SelectContainer({
  sortField,
  defaultValue,
  placeHolder,
  sortOptions = [],
}: SortProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentSort = searchParams.get(sortField) ?? defaultValue;

  function handleChange(value: string) {
    searchParams.set(sortField, value);
    searchParams.set("page", "1");
    setSearchParams(searchParams);
  }

  return (
    <div className="w-60">
      <Select defaultValue={currentSort}>
        <Select.Trigger size="sm">
          <Select.Value placeholder={placeHolder} />
        </Select.Trigger>

        <Select.Content>
          {sortOptions.map((group, index) => (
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

              {index < sortOptions.length - 1 && <Select.Separator />}
            </Fragment>
          ))}
        </Select.Content>
      </Select>
    </div>
  );
}

export default SelectContainer;
