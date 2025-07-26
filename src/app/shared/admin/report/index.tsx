'use client';

import {
  Accordion,
  Badge,
  Button,
  FileInput,
  Input,
  Modal,
  Textarea,
} from 'rizzui';
import { useState } from 'react';
import { routes } from '@/config/routes';
import { useSearchParams } from 'next/navigation';
import AnalyzeQuotationsTable from '../dashboard/tables/quotations/analyze-quotations';
import Link from 'next/link';
import { PiArrowDown, PiPlusBold } from 'react-icons/pi';
import ChunkedGrid from '../../custom-chunked-grid';
import { fetchTransactions } from '@/lib/transaction.helper';

export default function ReportComponent({
  className,
  spDetails,
  transactionStatus,
  data,
  customerDetails,
  requestDetails,
  quotations,
  startDate,
  assignedSps,
  bookingRequests,
}: {
  spDetails:any
  transactionStatus: any;
  data: any;
  assignedSps: any;
  startDate: any;
  customerDetails: any;
  className?: string;
  requestDetails: any;
  quotations: any;
  bookingRequests: any;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const searchParams = useSearchParams();
  const queryId = searchParams.get('id');
  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div className=" ">
        <div className="mb-6 flex flex-col @lg:flex-row @lg:justify-end">
          <Link
            href={{
              pathname: routes.admin.professionalQuotation,
              query: { jobId: queryId },
            }}
          >
            {/* <Button as="span" className="">
              <PiPlusBold className="me-1.5 h-[17px] w-[17px]" />
              Add New Quotation
            </Button> */}
          </Link>
        </div>
        <div className="mb-8 mt-4">
          <Accordion className="rounded-lg border border-gray-300 bg-gray-0 p-2 dark:bg-gray-50 sm:rounded-sm lg:rounded-xl lg:p-4 xl:rounded-2xl">
            <Accordion.Header>
              <div
                onClick={handleToggle}
                className="flex w-full items-center justify-between py-2 text-xl font-semibold"
              >
                {'Project details'}
                <PiArrowDown
                  className={`flex h-5 w-5 transform  transition-transform duration-300 ${
                    isOpen ? 'rotate-0' : '-rotate-90'
                  }`}
                />
              </div>
            </Accordion.Header>

            <Accordion.Body>
              <div className="mb-6">
                {
                  <ChunkedGrid
                    data={data}
                    dataChunkSize={8}
                    attachementsDetails={requestDetails} // className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                    requestDetails={requestDetails}
                    customerDetails={customerDetails} fundiDetails={spDetails}                  />
                }
              </div>
            </Accordion.Body>
          </Accordion>
        </div>

        <AnalyzeQuotationsTable
          requestDetails={requestDetails}
          transactionStatus={transactionStatus}
          startDate={startDate}
          customerDetails={customerDetails}
          assignedSps={assignedSps}
          bookingRequests={bookingRequests}
          quotations={quotations}
          className=""
        />
      </div>
    </>
  );
}
