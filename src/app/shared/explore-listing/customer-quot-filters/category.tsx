import { useEffect, useState } from 'react';
import { Select } from 'rizzui';
import {
  InitialStateType,
  categoryOptions,
} from '@/app/shared/explore-listing/customer-quot-filters/filter-utils';

export default function CategoryFilter({
  state,
  applyFilter,
}: {
  state: InitialStateType;
  applyFilter: (query: string, value: any) => void;
}) {
  const [selected, setSelected] = useState('any');

  useEffect(() => {
    if (state.category) setSelected(state.category);
  }, [state.category]);

  return (
    <Select
      dropdownClassName="!z-[1]"
      selectClassName="w-full"
      label="Category"
      labelClassName="text-start text-sm 2xl:text-base font-semibold text-gray-900 mb-5 font-lexend"
      placeholder="category"
      options={categoryOptions}
      value={selected}
      onChange={(value: string) => {
        setSelected(value);
        applyFilter('category', value);
      }}
      getOptionValue={(option) => option.value}
      displayValue={(selected) =>
        categoryOptions?.find((cat) => cat.value === selected)?.label ?? ''
      }
      inPortal={false}
    />
  );
}
