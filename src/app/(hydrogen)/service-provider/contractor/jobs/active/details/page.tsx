// 'use client'

import SpActiveJobDetailsCard from './active-job-details';
import {
  fetchCustomerDetails,
  fetchQuotation,
  fetchUserTransaction,
  getRequestDetails,
} from '@/lib/transaction.helper';

type PageProps = {
  className: string;
  searchParams: any;
};

export default async function JobDetailsPage({
  className,
  searchParams,
}: PageProps) {
  const requestId = searchParams.id;
  const customerRequest = await fetchUserTransaction(requestId);

  // const quotationId = customerRequest.metadata.quotations[0];
  const quotationId = customerRequest.metadata?.wonQuotation;

  const quotationDetails = await fetchQuotation(quotationId);

  // Generate request details for the ChunkedGrid component
  const requestDetails = getRequestDetails(customerRequest);

  const customerDetails = customerRequest
    ? await fetchCustomerDetails(customerRequest.takerId)
    : null;
  return (
    <>
      {quotationDetails === null || quotationDetails === undefined ? (
        <>
          <p>No quotation details for this job</p>
        </>
      ) : (
        <>
          <SpActiveJobDetailsCard
            data={customerRequest}
            customerDetails={customerDetails}
            // totalAmount={totalAmount}
            requestDetails={requestDetails}
            statusValue={''}
            quotationDetails={quotationDetails}
          />
        </>
      )}
    </>
  );
}
