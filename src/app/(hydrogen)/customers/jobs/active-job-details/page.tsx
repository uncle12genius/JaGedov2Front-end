// import SpJobsTable from '@/app/shared/service-provider/tables/sp-jobs-table';

import JobDetailsComponent from '@/app/shared/customers/job-details';
import apiRequest from '@/lib/apiService';
import {
  fetchCustomerDetails,
  fetchQuotation,
  getRequestDetails,
} from '@/lib/transaction.helper';
import ProfessionalActiveJobDetails from './professional';
import ContractorActiveJobDetails from './contractor';

const fetchTransactions = async (searchParams: any) => {
  try {
    const transactions = await apiRequest({
      method: 'GET',
      endpoint: `/transactions/${searchParams}`,
    });
    return transactions;
  } catch (error) {
    console.error('Failed to fetch transaction details:', error);
    return null;
  }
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
  const jobId = searchParams.id;
  const customerRequest = await fetchTransactions(jobId);

  const quotationId = customerRequest.metadata?.quotations?.[0] || '';

  const quotationDetails = (await fetchQuotation(quotationId)) || [];

  const totalAmount =
    quotationDetails?.metadata?.thirdTable?.professionalFees || [];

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
      {category === 'fundi' && (
        <JobDetailsComponent
          fundiDetails={fundiDetails}
          className={''}
          customerRequest={customerRequest}
          requests={requestDetails}
        />
      )}
      {category === 'professional' && (
        <ProfessionalActiveJobDetails
          customerDetails={customerDetails}
          className={''}
          requestDetails={requestDetails}
          fundiDetails={undefined}
          totalAmount={totalAmount}
          customerRequest={customerRequest}
          quotationDetails={quotationDetails}
        />
      )}
      {category === 'contractor' && (
        <ContractorActiveJobDetails
          data={customerRequest}
          customerDetails={customerDetails}
          className={''}
          requestDetails={requestDetails}
          fundiDetails={undefined}
          totalAmount={totalAmount}
          customerRequest={customerRequest}
          quotationDetails={quotationDetails}
        />
      )}
    </>
  );
}
