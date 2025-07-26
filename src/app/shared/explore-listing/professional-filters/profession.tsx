import { useEffect, useState } from 'react';
import { Select } from 'rizzui';
import {
  InitialStateType,
  statusOptions,
} from '@/app/shared/explore-listing/listing-filters/filter-utils';
import { serviceProviderCategories } from '@/data/sp-categories';

export default function ProfessionFilter({
  state,
  applyFilter,
}: {
  state: { profession: string; county: string };
  applyFilter: (query: string, value: any) => void;
}) {
  const [selected, setSelected] = useState('any');

  useEffect(() => {
    if (state.profession) setSelected(state.profession);
  }, [state.profession]);

  const professionalCategory = serviceProviderCategories.Professionals.map(
    (professional) => ({
      label: professional,
      value: professional?.toLowerCase().replace(/\s+/g, '-'),
    })
  );

  return (
    <Select
      dropdownClassName="!z-[1]"
      selectClassName="w-full"
      label="Profession"
      labelClassName="text-start text-sm 2xl:text-base font-semibold text-gray-900 my-10 font-lexend"
      placeholder="profession"
      options={professionalCategory}
      value={selected}
      onChange={(value: string) => {
        setSelected(value);
        applyFilter('profession', value);
      }}
      getOptionValue={(option) => option.value}
      displayValue={(selected) =>
        professionalCategory?.find((mhoa) => mhoa.value === selected)?.label ??
        ''
      }
      inPortal={false}
    />
  );
}
