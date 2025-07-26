import SpCompleteJobDetails from '.';
import {
  fetchCustomerDetails,
  fetchQuotation,
  fetchUserTransaction,
  getRequestDetails,
} from '@/lib/transaction.helper';

export default async function FundiCompleteJobDetails({
  searchParams,
}: {
  searchParams: any;
}) {
  const requestId = searchParams.id;
  // Fetch user transaction details
  const customerRequest = await fetchUserTransaction(requestId);

  const quotationId = customerRequest.metadata?.quotations?.[0] || '';

  const quotationDetails = (await fetchQuotation(quotationId)) || [];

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
      <SpCompleteJobDetails
        fundiDetails={fundiDetails}
        customerDetails={customerDetails}
        quotationDetails={quotationDetails}
        requestDetails={requestDetails}
        customerRequest={customerRequest}
      />
    </>
  );
}
