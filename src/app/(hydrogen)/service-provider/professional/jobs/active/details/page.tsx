import ActiveJobDetailsCard from '@/app/shared/admin/details/active-job-details';
import { Button, Modal, Progressbar } from 'rizzui';
import cn from '@/utils/class-names';
import {
  fetchCustomerDetails,
  fetchQuotation,
  fetchUserTransaction,
  getRequestDetails,
} from '@/lib/transaction.helper';
import { metaObject } from '@/config/site.config';
import SpActiveJobDetailsCard from './active-job-details';

export const metadata = {
  ...metaObject('Active Job Details'),
};

type PageProps = {
  className: string;
  searchParams: any;
  // other props as needed
};

export default async function JobDetailsPage({
  className,
  searchParams,
}: PageProps) {
  const requestId = searchParams.id;
  const customerRequest = await fetchUserTransaction(requestId);

  // const quotationId = customerRequest.metadata.quotations[0];
  const quotationId = customerRequest.metadata?.wonQuotation;

  const status = customerRequest.status;
  const quotationDetails = await fetchQuotation(quotationId);

  const totalAmount = quotationDetails?.metadata?.thirdTable.professionalFees;

  // Fetch customer details using takerId from the customerRequest
  const customerDetails = customerRequest
    ? await fetchCustomerDetails(customerRequest.takerId)
    : null;

  const fundiDetails = customerRequest
    ? await fetchCustomerDetails(customerRequest.ownerId)
    : null;

  // Generate request details for the ChunkedGrid component
  const requestDetails = getRequestDetails(customerRequest);
  return (
    <>
      {quotationDetails === null || quotationDetails === undefined ? (
        <>
          <p>No quotation found</p>
        </>
      ) : (
        <>
          <SpActiveJobDetailsCard
            customerDetails={customerDetails}
            data={customerRequest}
            totalAmount={totalAmount}
            requestDetails={requestDetails}
            statusValue={status}
            quotationDetails={quotationDetails}
          />
        </>
      )}
    </>
  );
}
