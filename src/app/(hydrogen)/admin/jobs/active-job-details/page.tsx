// import SpJobsTable from '@/app/shared/service-provider/tables/sp-jobs-table';
import {
  fetchCustomerDetails,
  fetchQuotation,
  fetchUserTransaction,
  getRequestDetails,
} from '@/lib/transaction.helper';
import { metaObject } from '@/config/site.config';
import ProfessionalActiveJobDetails from './professional-active';
import ContractorActiveJobDetails from './contractor-active';
import ActiveJobDetailsIndex from '.';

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

  const quotationId = customerRequest.metadata?.quotations?.[0] || '';

  const quotationDetails = (await fetchQuotation(quotationId)) || [];

  const totalAmount =
    quotationDetails?.metadata?.thirdTable?.professionalFees || [];

  // Fetch customer details using takerId from the customerRequest
  const customerDetails = customerRequest
    ? await fetchCustomerDetails(customerRequest.takerId)
    : null;

  const fundiDetails = customerRequest
    ? await fetchCustomerDetails(customerRequest.ownerId)
    : null;

  // Generate request details for the ChunkedGrid component
  const requestDetails = getRequestDetails(customerRequest);
  const category = requestDetails.Category;
  return (
    <>
      {category === 'contractor' && (
        <ContractorActiveJobDetails
          customerRequest={customerRequest}
          totalAmount={totalAmount}
          fundiDetails={fundiDetails}
          quotationDetails={quotationDetails}
          requestDetails={requestDetails}
          className={''}
        />
      )}
      {category === 'professional' && (
        <ProfessionalActiveJobDetails
          className={''}
          requestDetails={requestDetails}
          fundiDetails={fundiDetails}
          totalAmount={totalAmount}
          customerRequest={customerRequest}
          customerDetails={customerDetails}
          quotationDetails={quotationDetails}
        />
      )}

      {category === 'fundi' && (
        <ActiveJobDetailsIndex
          className={''}
          requestDetails={requestDetails}
          fundiDetails={fundiDetails}
          totalAmount={totalAmount}
          customerRequest={customerRequest}
          customerDetails={customerDetails}
          quotationDetails={quotationDetails}
        />
      )}
    </>
  );
}
