import CompleteJobDetails from '@/app/shared/service-provider/details/complete-job-details';
import { metaObject } from '@/config/site.config';
import { Title } from 'rizzui';
import {
  fetchCustomerDetails,
  fetchQuotation,
  fetchUserTransaction,
  getRequestDetails,
} from '@/lib/transaction.helper';

export const metadata = {
  ...metaObject(),
};

type PageProps = {
  className: string;
  searchParams: any;
};

export default async function JobsPage({ className, searchParams }: PageProps) {
  const requestId = searchParams.id;
  const jobDetails = await fetchUserTransaction(requestId);
  // const quotationId = customerRequest.metadata.quotations[0];

  const quotationId = jobDetails.metadata?.wonQuotation;

  const quotationDetails = await fetchQuotation(quotationId);
  const requestDetails = getRequestDetails(jobDetails);
  const spRatingId = jobDetails.metadata.spRatingId;
  const customerRatingId = jobDetails.metadata.customerRatingId;

  const customerDetails = jobDetails
    ? await fetchCustomerDetails(jobDetails.takerId)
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
            Job #{quotationDetails.topicId}
          </Title>
          <CompleteJobDetails
            requestDetails={requestDetails}
            quotationDetails={quotationDetails}
            spRatingId={spRatingId}
            customerRatingId={customerRatingId}
            data={jobDetails}
            customerDetails={customerDetails}
          />
        </>
      )}
    </>
  );
}
