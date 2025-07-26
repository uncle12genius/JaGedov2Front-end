'use client';

import { requestDetails } from '@/data/job-data';
import { PiArrowDown } from 'react-icons/pi';
import { Accordion } from 'rizzui';
import ChunkedGrid from '../custom-chunked-grid';
import { useState } from 'react';

export default function CollapsableJobDetails({
  requestDetails,
  customerDetails,
  data,
}: {
  requestDetails: any;
  data: any;
  customerDetails: any;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <Accordion className="rounded-lg border border-gray-300 bg-gray-0 p-2 dark:bg-gray-50 sm:rounded-sm lg:rounded-xl lg:p-4 xl:rounded-2xl">
      <Accordion.Header>
        <div
          onClick={handleToggle}
          className="flex w-full items-center justify-between py-2 text-xl font-semibold"
        >
          {'Project Details'}
          <PiArrowDown
            className={`flex h-5 w-5 transform  transition-transform duration-300 ${
              isOpen ? 'rotate-0' : '-rotate-90'
            }`}
          />
        </div>
      </Accordion.Header>

      <Accordion.Body>
        <div className="mt-4">
          {
            <ChunkedGrid
              data={data}
              dataChunkSize={8}
              attachementsDetails={requestDetails} // className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              requestDetails={requestDetails}
              customerDetails={customerDetails} fundiDetails={undefined}            />
          }
        </div>
      </Accordion.Body>
    </Accordion>
  );
}
function usestate(): [any, any] {
  throw new Error('Function not implemented.');
}
