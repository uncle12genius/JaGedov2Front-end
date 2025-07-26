'use client';

import { routes } from '@/config/routes';
import Link from 'next/link';
import { Button, Textarea } from 'rizzui';
import { contractorRequestDetailsData } from '@/data/custom-job-details-data';
import { useSearchParams } from 'next/navigation';
import ChunkedGrid from '@/app/shared/custom-chunked-grid';
import { useSession } from 'next-auth/react';
import WidgetCard3 from '@/components/cards/widget-card3';

export default function RequestDetails({
  requestDetails,
  customerDetails,
}: {
  requestDetails: any;
  customerDetails: any;
}) {
  const { data: session } = useSession();
  const searchParams = useSearchParams();
  //   const pathname = usePathname()

  const notes = requestDetails.metadata.adminNotes;
  const requestId = searchParams.get('id');
  const jobId = requestId;
  //   const contractor = pathname.includes('contractor')

  const request = {
    Category: 'Contractor',
    'Sub-Category': requestDetails.metadata.contractor,
    'Request Type': requestDetails.metadata.packageType,
    County: requestDetails.metadata.county,
    'Sub-County': requestDetails.metadata.subCounty,
    'Estate/Village': requestDetails.metadata.village,
    'Request Date': new Date(requestDetails.startDate).toLocaleString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }),
    Status: requestDetails.status,
    'Start Date': new Date(requestDetails.startDate).toLocaleString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }),
    'End Date': new Date(requestDetails.endDate).toLocaleString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }),
    'Invoice Number': requestDetails.id,
    'Payment Status': requestDetails.status,
    Amount: requestDetails.metadata.amount,
    Uploads: requestDetails.metadata.uploads,
    AdminUploads: requestDetails.metadata.AdminUploads,
  };


  return (
    <>
      <div className="my-4">
        <ChunkedGrid
          data={requestDetails}
          dataChunkSize={8}
          attachementsDetails={request}
          requestDetails={request}
          customerDetails={customerDetails}
          fundiDetails={undefined}
        />
      </div>

      <WidgetCard3
        title="NOTES"
        rounded="lg"
        className="mt-4"
        action={
          <Textarea
            size="sm"
            className="ml-12 flex-grow self-center text-lg"
            value={requestDetails.metadata.adminNotes}
            readOnly
          />
        }
      />

      <div className="flex justify-center space-x-4 pt-5">
        {requestDetails.metadata?.contractors?.length > 0 &&
        requestDetails.metadata?.contractors?.includes(
          session?.user?.metadata?.assetId
        ) ? (
          <Link
            href={{
              pathname: routes.serviceProvider.contractor.rfqStandardTWo,
              query: { jobId },
            }}
          >
            <Button className="w-62" disabled>
              Create Quotation
            </Button>
          </Link>
        ) : (
          <>
            <Link
              href={{
                pathname: routes.serviceProvider.contractor.rfqStandardTWo,
                query: { jobId },
              }}
            >
              <Button className="w-62">Create Quotation</Button>
            </Link>
          </>
        )}
        <Link href={routes.serviceProvider.contractor.requisitions}>
          <Button variant="outline" className="w-32">
            Back
          </Button>
        </Link>
      </div>
    </>
  );
}
