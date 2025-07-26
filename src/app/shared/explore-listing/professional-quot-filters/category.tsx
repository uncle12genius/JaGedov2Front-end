import { useEffect, useState } from 'react';
import { Select } from 'rizzui';
import { InitialStateType } from '@/app/shared/explore-listing/professional-quot-filters/filter-utils';
import { serviceProviderCategories } from '@/data/sp-categories';

export default function CategoryFilter({
  state,
  applyFilter,
}: {
  state: { subCategory: string; status: string };
  applyFilter: (query: string, value: any) => void;
}) {
  const [selected, setSelected] = useState('any');

  useEffect(() => {
    if (state.subCategory) setSelected(state.subCategory);
  }, [state.subCategory]);

  const professionalCategory = serviceProviderCategories.Professionals.map(
    (professional) => ({
      label: professional,
      value: professional?.toLowerCase(),
    })
  );
  return (
    <Select
      dropdownClassName="!z-[1]"
      selectClassName="w-full"
      label="Category"
      labelClassName="text-start text-sm 2xl:text-base font-semibold text-gray-900 mb-5 font-lexend"
      placeholder="sub category"
      options={professionalCategory}
      value={selected}
      onChange={(value: string) => {
        setSelected(value);
        applyFilter('subCategory', value);
      }}
      getOptionValue={(option) => option.value}
      displayValue={(selected) =>
        professionalCategory?.find((cat) => cat.value === selected)?.label ?? ''
      }
      inPortal={false}
    />
  );
}
