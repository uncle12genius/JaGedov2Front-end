import ViewProfessionalQuotationComponent from '@/app/shared/service-provider/view-quotation/professional';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import { Title } from 'rizzui';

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

  const fetchQuotation = async () => {
    try {
      const quotation = await apiRequest({
        method: 'GET',
        endpoint: `/messages/${messageId}`,
      });

      return quotation;
    } catch (error) {
      console.error('Error fetching request details:', error);
      return null;
    }
  };

  const quotationDetails = await fetchQuotation();

  // Assuming quotationId is part of the quotationDetails
  const quotationId = quotationDetails?.id || requestId; // Adjust this based on your actual structure

  return (
    <>
      <Title as="h4" className="mb-2 pb-5 font-semibold @2xl:mb-5">
        QTN {requestId}
      </Title>
      <ViewProfessionalQuotationComponent
        quotationDetails={quotationDetails}
        quotationId={quotationId} // Pass quotationId as a prop
      />
    </>
  );
}
