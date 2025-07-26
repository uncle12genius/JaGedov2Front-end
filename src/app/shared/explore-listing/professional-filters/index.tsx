'use client';

// import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { PiSliders } from 'react-icons/pi';
import { Popover, Button, Title } from 'rizzui';
import cn from '@/utils/class-names';
import { useDrawer } from '@/app/shared/drawer-views/use-drawer';
const FilterDrawerView = dynamic(
  () => import('@/app/shared/explore-listing/professional-filters/drawer-view'),
  { ssr: false }
);

export default function ProfessionalAssignmentFilters({
  className,
}: {
  className?: string;
}) {
  const { openDrawer, closeDrawer } = useDrawer();

  return (
    <div className={cn('flex items-center justify-between gap-3 ', className)}>
      <Button
        type="button"
        className="flex-shrink-0"
        onClick={() =>
          openDrawer({
            view: <FilterDrawerView />,
            placement: 'right',
          })
        }
      >
        <PiSliders className="me-2 h-4 w-4 rotate-90" />
        Filters
      </Button>
    </div>
  );
}
