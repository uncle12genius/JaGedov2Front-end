'use client';

// import MetricCard from "@/components/cards/metric-card";
import { routes } from '@/config/routes';
import Link from 'next/link';
import { Button, Checkbox, Textarea, Text } from 'rizzui';
import ChunkedGrid from '../../custom-chunked-grid';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import WidgetCard3 from '@/components/cards/widget-card3';

export default function ProfessionalAvailability({
  requestDetails,
  customerDetails,
}: {
  requestDetails: any;
  customerDetails: any;
}) {
  const { data: session } = useSession();

  const notes = requestDetails.metadata?.adminNotes || '';

  const searchParams = useSearchParams();
  const router = useRouter();
  const requestId = searchParams.get('id');
  const jobId = requestId;
  const request = {
    Category: requestDetails.metadata.category,
    'Sub-Category': requestDetails?.metadata?.profession,
    'Request Type': requestDetails?.metadata?.packageType,
    County: requestDetails?.metadata?.county,
    'Sub-County': requestDetails?.metadata?.subCounty,
    'Estate/Village': requestDetails?.metadata?.village,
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
    'Payment Status': requestDetails.metadata?.paymentStatus,
    Amount: requestDetails?.metadata?.amount,
    Uploads: requestDetails?.metadata?.uploads,
    AdminUploads: requestDetails?.metadata?.adminUploads,
  };

  return (
    <>
      <div className="my-4">
        <ChunkedGrid
          data={requestDetails}
          dataChunkSize={8}
          attachementsDetails={request}
          requestDetails={request}
          customerDetails={customerDetails} fundiDetails={undefined}        />
      </div>

      <WidgetCard3
        title="NOTES"
        rounded="lg"
        className="mt-4"
        action={
          <Text className="ml-12 flex-grow self-left text-lg">
            {/* {"Here are some notes from the admin regarding this request."} */}
            {notes}
          </Text >
            // size="sm"
            // className="ml-12 flex-grow self-center text-lg"
            // value={notes}
            // readOnly
          // />
        }
      />

      <div className="flex justify-center space-x-4 pt-5">
        {requestDetails.metadata?.professionals?.length > 0 &&
        requestDetails.metadata?.professionals?.includes(
          session?.user?.metadata?.assetId
        ) ? (
          <Link
            href={{
              pathname: routes.serviceProvider.professional.rfqStandardTWo,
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
                pathname: routes.serviceProvider.professional.rfqStandardTWo,
                query: { jobId },
              }}
            >
              <Button className="w-62">Create Quotation</Button>
            </Link>
          </>
        )}

        <Button
          onClick={() => router.back()}
          variant="outline"
          className="w-32"
        >
          Back
        </Button>
        {/* </Link> */}
      </div>
    </>
  );
}
