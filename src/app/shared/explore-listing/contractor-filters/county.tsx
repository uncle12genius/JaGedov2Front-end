import { useEffect, useState } from 'react';
import { Select } from 'rizzui';
import { counties } from '@/data/counties';

export default function CountyFilter({
  state,
  applyFilter,
}: {
  state: { profession: string; county: string };
  applyFilter: (query: string, value: any) => void;
}) {
  const [selected, setSelected] = useState('any');

  useEffect(() => {
    if (state.county) setSelected(state.county);
  }, [state.county]);

  type CountyData = {
    [county: string]: string[];
  };

  type County = {
    label: string;
    value: string;
  };

  // const mapCounties = (data: CountyData) => {
  //   return Object.entries(data).flatMap(([county, subCounties]) => {
  //     const countyLabelValue = { label: county, value: county.toLowerCase() };
  //     const subCountyEntries = subCounties.map((subCounty: string) => ({
  //       label: subCounty,
  //       value: subCounty.toLowerCase().replace(/\s+/g, '_'),
  //     }));
  //     return [countyLabelValue, ...subCountyEntries];
  //   });
  // };

  const mapCounties = (data: CountyData) => {
    return Object.entries(data).flatMap(([county]) => {
      const countyLabelValue = { label: county, value: county?.toLowerCase() };
      return [countyLabelValue];
    });
  };

  const countyCategories = mapCounties(counties);

  return (
    <Select
      dropdownClassName="!z-[1]"
      selectClassName="w-full"
      label="County"
      labelClassName="text-start text-sm 2xl:text-base font-semibold text-gray-900 mb-5 font-lexend"
      placeholder="county"
      options={countyCategories}
      value={selected}
      onChange={(value: string) => {
        setSelected(value);
        applyFilter('county', value);
      }}
      getOptionValue={(option) => option.value}
      displayValue={(selected) =>
        countyCategories?.find((cat) => cat.value === selected)?.label ?? ''
      }
      inPortal={false}
    />
  );
}
