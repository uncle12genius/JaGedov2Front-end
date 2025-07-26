'use client';
import StatusField from '@/components/controlled-table/status-field';
import { Button } from 'rizzui';
import { PiTrashDuotone } from 'react-icons/pi';

const categoryOptions = [
  {
    label: 'Designer',
    value: 'designer',
  },
  {
    label: 'Developer',
    value: 'developer',
  },
  {
    label: 'Animator',
    value: 'animator',
  },
  {
    label: 'Artist',
    value: 'artist',
  },
];

const countyOptions = [
  { label: 'Baringo', value: 'baringo' },
  { label: 'Bomet', value: 'bomet' },
  { label: 'Bungoma', value: 'bungoma' },
  { label: 'Busia', value: 'busia' },
  { label: 'Elgeyo-Marakwet', value: 'elgeyo-marakwet' },
  { label: 'Embu', value: 'embu' },
  { label: 'Garissa', value: 'garissa' },
  { label: 'Homa Bay', value: 'homa-bay' },
  { label: 'Isiolo', value: 'isiolo' },
  { label: 'Kajiado', value: 'kajiado' },
  { label: 'Kakamega', value: 'kakamega' },
  { label: 'Kericho', value: 'kericho' },
  { label: 'Kiambu', value: 'kiambu' },
  { label: 'Kilifi', value: 'kilifi' },
  { label: 'Kirinyaga', value: 'kirinyaga' },
  { label: 'Kisii', value: 'kisii' },
  { label: 'Kisumu', value: 'kisumu' },
  { label: 'Kitui', value: 'kitui' },
  { label: 'Kwale', value: 'kwale' },
  { label: 'Laikipia', value: 'laikipia' },
  { label: 'Lamu', value: 'lamu' },
  { label: 'Machakos', value: 'machakos' },
  { label: 'Makueni', value: 'makueni' },
  { label: 'Mandera', value: 'mandera' },
  { label: 'Marsabit', value: 'marsabit' },
  { label: 'Meru', value: 'meru' },
  { label: 'Migori', value: 'migori' },
  { label: 'Mombasa', value: 'mombasa' },
  { label: 'Murang\'a', value: 'muranga' },
  { label: 'Nairobi City', value: 'nairobi-city' },
  { label: 'Nakuru', value: 'nakuru' },
  { label: 'Nandi', value: 'nandi' },
  { label: 'Narok', value: 'narok' },
  { label: 'Nyamira', value: 'nyamira' },
  { label: 'Nyandarua', value: 'nyandarua' },
  { label: 'Nyeri', value: 'nyeri' },
  { label: 'Samburu', value: 'samburu' },
  { label: 'Siaya', value: 'siaya' },
  { label: 'Taita-Taveta', value: 'taita-taveta' },
  { label: 'Tana River', value: 'tana-river' },
  { label: 'Tharaka-Nithi', value: 'tharaka-nithi' },
  { label: 'Trans Nzoia', value: 'trans-nzoia' },
  { label: 'Turkana', value: 'turkana' },
  { label: 'Uasin Gishu', value: 'uasin-gishu' },
  { label: 'Vihiga', value: 'vihiga' },
  { label: 'Wajir', value: 'wajir' },
  { label: 'West Pokot', value: 'west-pokot' }
];

const paidOptions = [
  {
    label: 'Paid',
    value: 'paid',
  },
  {
    label: 'Unpaid',
    value: 'unpaid',
  },
];
const statusOptions = [
  {
    label: 'Live',
    value: 'live',
  },
  {
    label: 'Closed',
    value: 'closed',
  },
];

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
          dropdownClassName="!z-10"
          className="w-full min-w-[158px] @[42rem]:w-auto"
          placeholder="County"
          options={countyOptions}
          value={filters['type']}
          onChange={(value: string) => {
            updateFilter('type', value);
          }}
          getOptionValue={(option: { value: any }) => option.value}
          displayValue={(selected: string) =>
            countyOptions.find((option) => option.label === selected)
              ?.label ?? ''
          }
          placement="bottom-start"
        />
        {/* <StatusField
          placeholder="Status"
          dropdownClassName="!z-10"
          className="w-full min-w-[145px] @[42rem]:w-auto"
          options={paidOptions}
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
