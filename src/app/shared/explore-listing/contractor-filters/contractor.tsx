import { useEffect, useState } from 'react';
import { Select } from 'rizzui';
import { serviceProviderCategories } from '@/data/sp-categories';

export default function ContractorFilter({
  state,
  applyFilter,
}: {
  state: { contractor: string; county: string };
  applyFilter: (query: string, value: any) => void;
}) {
  const [selected, setSelected] = useState('any');

  useEffect(() => {
    if (state.contractor) setSelected(state.contractor);
  }, [state.contractor]);

  const contractorCategory = serviceProviderCategories.Contractors.map(
    (contractor) => ({
      label: contractor,
      value: contractor?.toLowerCase(),
    })
  );

  return (
    <Select
      dropdownClassName="!z-[1]"
      selectClassName="w-full"
      label="Contractor"
      labelClassName="text-start text-sm 2xl:text-base font-semibold text-gray-900 my-10 font-lexend"
      placeholder="contractor"
      options={contractorCategory}
      value={selected}
      onChange={(value: string) => {
        setSelected(value);
        applyFilter('contractor', value);
      }}
      getOptionValue={(option) => option.value}
      displayValue={(selected) =>
        contractorCategory?.find((mhoa) => mhoa.value === selected)?.label ?? ''
      }
      inPortal={false}
    />
  );
}
