'use client';

// import MetricCard from "@/components/cards/metric-card";
import { routes } from '@/config/routes';
import Link from 'next/link';
import { Button, Checkbox, Textarea } from 'rizzui';
import ChunkedGrid from '../../custom-chunked-grid';
import { professionalRequestDetailsData } from '@/data/custom-job-details-data';
import { useRouter, useSearchParams } from 'next/navigation';
import CollapsableJobDetails from '../../commons/job-details-collapsable';

export default function ProfessionalAvailabilitySmall({
  requestDetails,
  customerDetails,
}: {
  requestDetails: any;
  customerDetails: any;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const requestId = searchParams.get('id');
  const jobId = requestId;

  const request = {
    Category: 'Professional',
    'Sub-Category': requestDetails.metadata.profession,
    'Request Type': requestDetails.metadata.packageType,
    County: requestDetails.metadata.county,
    'Sub-County': requestDetails.metadata.subCounty,
    'Estate/Village': requestDetails.metadata.village,
    'Request Date': requestDetails?.startDate
      ? new Date(requestDetails?.startDate).toLocaleString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })
      : 'N/A',
    Status: requestDetails.status,
    'Start Date': requestDetails?.startDate
      ? new Date(requestDetails?.startDate).toLocaleString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })
      : 'N/A',
    'End Date': requestDetails?.endDate
      ? new Date(requestDetails?.endDate).toLocaleString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })
      : 'N/A',
    'Invoice Number': requestDetails.id,
    'Payment Status': requestDetails.status,
    Amount: requestDetails.metadata.amount,
    Uploads: requestDetails.metadata.uploads,
  };

  return (
    <>
      <div className="my-4">
        <CollapsableJobDetails
          requestDetails={request}
          customerDetails={customerDetails}
          data={requestDetails}
        />
      </div>
    </>
  );
}
