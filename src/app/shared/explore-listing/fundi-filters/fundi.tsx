import { useEffect, useState } from 'react';
import { Select } from 'rizzui';
import { InitialStateType, skillsOptions } from './filter-utils';

export default function ProfessionFilter({
  state,
  applyFilter,
}: {
  state: InitialStateType;
  applyFilter: (query: string, value: any) => void;
}) {
  const [selected, setSelected] = useState('any');

  useEffect(() => {
    if (state.skill) setSelected(state.skill);
  }, [state.skill]);

  const skillCategory = skillsOptions.map((skill) => ({
    label: skill.label,
    value: skill.value.toLowerCase(),
  }));

  return (
    <Select
      dropdownClassName="!z-[1]"
      selectClassName="w-full"
      label="Skill"
      labelClassName="text-start text-sm 2xl:text-base font-semibold text-gray-900 my-10 font-lexend"
      placeholder="skill"
      options={skillCategory}
      value={selected}
      onChange={(value: string) => {
        setSelected(value);
        applyFilter('skill', value);
      }}
      getOptionValue={(option) => option.value}
      displayValue={(selected) =>
        skillCategory?.find((mhoa) => mhoa.value === selected)?.label ?? ''
      }
      inPortal={false}
    />
  );
}
