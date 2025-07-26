'use client';

import { Button, Title, ActionIcon } from 'rizzui';
// import SimpleBar from '@ui/simplebar';

import SimpleBar from 'simplebar-react';

import { useFilterControls } from '@/hooks/use-filter-control';
import { useDrawer } from '@/app/shared/drawer-views/use-drawer';
import { initialState } from '@/app/shared/explore-listing/listing-filters/filter-utils';
import { PiXBold } from 'react-icons/pi';
import hasSearchedParams from '@/utils/has-searched-params';
import CountyFilter from './county';
import ContractorFilter from './contractor';
import { useRouter, useSearchParams } from 'next/navigation';

export default function FilterDrawerView() {
  const { state, reset, applyFilter, clearFilter } = useFilterControls<
    typeof initialState,
    any
  >(initialState);
  const { closeDrawer } = useDrawer();
  const router = useRouter();
  const searchParams = useSearchParams();
  const resetFilter = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('contractor');
    url.searchParams.delete('county');
    router.replace(url.pathname + url.search);
  };

  return (
    <div className="relative flex h-full w-full flex-col bg-white px-5 py-3.5 dark:bg-gray-50">
      <div className="-mx-5 mb-6 flex items-center justify-between border-b border-muted px-4 pb-4">
        <Title as="h5" className="font-semibold">
          Filters
        </Title>
        <ActionIcon
          size="sm"
          rounded="full"
          variant="text"
          onClick={() => closeDrawer()}
        >
          <PiXBold className="h-4 w-4" />
        </ActionIcon>
      </div>

      <SimpleBar className="-mx-5 min-h-[calc(100%-10rem)]">
        <div className="space-y-10 px-5">
          <CountyFilter state={state} applyFilter={applyFilter} />
        </div>
        <div className="space-y-10 px-5 py-20">
          <ContractorFilter state={state} applyFilter={applyFilter} />
        </div>
      </SimpleBar>

      <div className="sticky bottom-0 flex items-center justify-center gap-3 bg-white pb-3 pt-5 dark:bg-gray-50">
        {hasSearchedParams() &&
        (searchParams.get('county') || searchParams.get('contractor')) ? (
          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              resetFilter(); //remove filters on the two keys that were selected.
              closeDrawer();
            }}
            className="flex-shrink-0"
          >
            Reset All
          </Button>
        ) : null}
        <Button size="lg" className="w-full" onClick={() => closeDrawer()}>
          Show results
        </Button>
      </div>
    </div>
  );
}
