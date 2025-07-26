import { useEffect, useState } from 'react';
import { Select } from 'rizzui';
import {
  InitialStateType,
  statusOptions,
} from '@/app/shared/explore-listing/professional-req-filters/filter-utils';

export default function StatusFilter({
  state,
  applyFilter,
}: {
  state: InitialStateType;
  applyFilter: (query: string, value: any) => void;
}) {
  const [selected, setSelected] = useState('any');

  useEffect(() => {
    if (state.status) setSelected(state.status);
  }, [state.status]);

  return (
    <Select
      dropdownClassName="!z-[1]"
      selectClassName="w-full"
      label="Status"
      labelClassName="text-start text-sm 2xl:text-base font-semibold text-gray-900 mb-5 font-lexend"
      placeholder="status"
      options={statusOptions}
      value={selected}
      onChange={(value: string) => {
        setSelected(value);
        applyFilter('status', value);
      }}
      getOptionValue={(option) => option.value}
      displayValue={(selected) =>
        statusOptions?.find((mhoa) => mhoa.value === selected)?.label ?? ''
      }
      inPortal={false}
    />
  );
}
