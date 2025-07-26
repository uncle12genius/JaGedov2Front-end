// import SpActiveJobsTable from '@/app/shared/service-provider/tables/sp-active-jobs-table';
import CompleteJobDetails from '@/app/shared/service-provider/details/complete-job-details';
// import CompletedJobDetails from '@/app/shared/service-provider/details/complete-job-details';
// import SpCompletedJobsTable from '@/app/shared/service-provider/tables/sp-completed-jobs-table';
// import SpJobsTable from '@/app/shared/service-provider/tables/sp-jobs-table';
import { metaObject } from '@/config/site.config';
import {
  fetchUserTransaction,
  getRequestDetails,
  fetchQuotation,
  fetchCustomerDetails,
} from '@/lib/transaction.helper';
import { Title } from 'rizzui';

export const metadata = {
  ...metaObject(),
};

export default async function JobsPage({
  searchParams,
}: {
  searchParams: any;
}) {
  const jobDetails = await fetchUserTransaction(searchParams.id);

  const spRatingId = jobDetails.metadata.spRatingId;
  const customerRatingId = jobDetails.metadata.customerRatingId;

  const requestId = searchParams.id;
  const customerRequest = await fetchUserTransaction(requestId);
  // const quotationId = customerRequest.metadata.quotations[0];
  const quotationId = customerRequest.metadata?.wonQuotation;

  const quotationDetails = await fetchQuotation(quotationId);
  const formattedRequest = getRequestDetails(jobDetails);

  const customerDetails = customerRequest
    ? await fetchCustomerDetails(customerRequest.takerId)
    : null;

  return (
    <>
      {quotationDetails === null || quotationDetails === undefined ? (
        <>
          <p>No quotation found</p>
        </>
      ) : (
        <>
          <Title as="h4" className="mb-3.5 pb-5 font-semibold @2xl:mb-5">
            JOB #{searchParams.id}
          </Title>

          <CompleteJobDetails
            data={customerRequest}
            customerDetails={customerDetails}
            requestDetails={formattedRequest}
            quotationDetails={quotationDetails}
            spRatingId={spRatingId}
            customerRatingId={customerRatingId}
          />
        </>
      )}
    </>
  );
}
