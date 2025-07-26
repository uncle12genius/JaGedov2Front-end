'use client';
import StatusField from '@/components/controlled-table/status-field';
import { Button } from 'rizzui';
import { PiTrashDuotone } from 'react-icons/pi';
import { counties } from '@/data/counties';
import { fundiSkills } from '@/app/shared/custom-sign-up/fundi-fields/data';

const countyOptions = Object.keys(counties).map((key) => ({
  label: key,
  value: key,
}));

const skillOptions = fundiSkills.map((skill) => ({
  label: skill.label,
  value: skill.value,
}));

type FilterElementProps = {
  isFiltered: boolean;
  filters: { [key: string]: any };
  updateFilter: (columnId: string, filterValue: string | any[]) => void;
  handleReset: () => void;
};
export default function FilterElement({
  isFiltered,
  filters,
  updateFilter,
  handleReset,
}: FilterElementProps) {
  return (
    <div className="flex w-full flex-col items-center gap-3 @[29rem]:flex-row @[42rem]:w-auto @[57rem]:-ms-4">
      <div className="flex w-full flex-col gap-3 @[22rem]:flex-row @[42rem]:w-auto">
        <StatusField
          placeholder="Skill"
          dropdownClassName="!z-10"
          className="w-full min-w-[145px] @[42rem]:w-auto"
          options={skillOptions}
          value={filters['skill']}
          onChange={(value: string) => {
            updateFilter('skill', value);
          }}
          getOptionValue={(option) => option.label}
        />

        <StatusField
          placeholder="County"
          dropdownClassName="!z-10"
          className="w-full min-w-[145px] @[42rem]:w-auto"
          options={countyOptions}
          value={filters['county']}
          onChange={(value: string) => {
            updateFilter('county', value);
          }}
          getOptionValue={(option) => option.label}
        />

        {/* <StatusField
          placeholder="Status"
          dropdownClassName="!z-10"
          className="w-full min-w-[145px] @[42rem]:w-auto"
          options={statusOptions}
          value={filters['status']}
          onChange={(value: string) => {
            updateFilter('status', value);
          }}
          getOptionValue={(option) => option.label}
        /> */}
      </div>
      {isFiltered ? (
        <Button
          size="sm"
          onClick={() => {
            handleReset();
          }}
          className="h-8 bg-gray-200/70"
          variant="flat"
        >
          <PiTrashDuotone className="me-1.5 h-[17px] w-[17px]" /> Clear
        </Button>
      ) : null}
    </div>
  );
}
