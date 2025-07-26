import CollapsableJobDetails from '@/app/shared/commons/job-details-collapsable';
import ViewProfessionalQuotationComponent from '@/app/shared/service-provider/view-quotation/professional';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import {
  fetchCustomerDetails,
  fetchUserTransaction,
  getRequestDetails,
} from '@/lib/transaction.helper';
import { Title } from 'rizzui';
// import { Title } from 'rizzui';

export const metadata = {
  ...metaObject(),
};

export default async function QuotationDetailsPage({
  searchParams,
}: {
  searchParams: any;
}) {
  const requestId = searchParams.jobId;
  const messageId = searchParams.messageId;

  const jobDetails = await fetchUserTransaction(requestId);

  const formattedjobDetails = getRequestDetails(jobDetails) || [];
  const fetchQuotation = async () => {
    // try {
    //   const quotations = await apiRequest({
    //     method: 'GET',
    //     endpoint: `/messages?status=assigned&id[]=${quotationsArray}`,
    //   });

    try {
      const quotation = await apiRequest({
        method: 'GET',
        endpoint: `/messages/${messageId}`,
      });

      return quotation;
    } catch (error) {
      console.error('Error fetching request details:', error);
      // Handle error accordingly
      return null;
    }
  };

  const quotationDetails = await fetchQuotation();

  const customerDetails = jobDetails
    ? await fetchCustomerDetails(jobDetails.takerId)
    : null;

  return (
    <>
      <Title as="h4" className="mb-2 pb-5 font-semibold @2xl:mb-5">
        QTN {requestId}
      </Title>

      <CollapsableJobDetails
        requestDetails={formattedjobDetails}
        data={jobDetails}
        customerDetails={customerDetails}
      />
      <ViewProfessionalQuotationComponent
        quotationDetails={quotationDetails}
        quotationId={quotationDetails.id}
      />
    </>
  );
}
