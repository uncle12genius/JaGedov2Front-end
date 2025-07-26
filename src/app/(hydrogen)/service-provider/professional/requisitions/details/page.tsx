import ProfessionalAvailability from '@/app/shared/service-provider/confirm-availability/professional-availability';
import { metaObject } from '@/config/site.config';
import { Title } from 'rizzui';
import apiRequest from '@/lib/apiService';
import { fetchCustomerDetails } from '@/lib/transaction.helper';

export const metadata = {
  ...metaObject(),
};

export default async function RFQEmergencyFundiPage({
  searchParams,
}: {
  searchParams?: any;
}) {
  const fetchRequestDetails = async () => {
    try {
      const transactionDetails = await apiRequest({
        method: 'GET',
        endpoint: `/transactions/${searchParams.id}`,
      });

      return transactionDetails;
    } catch (error) {
      console.error('Error fetching user details:', error);
    }
  };

  const requestDetails = await fetchRequestDetails();

  const customerDetails = requestDetails
    ? (await fetchCustomerDetails(requestDetails.takerId)) || []
    : null;

  return (
    <>
      <Title as="h4" className="mb-3.5 pb-5 font-semibold @2xl:mb-5">
        REQ {requestDetails?.id}
      </Title>

      <ProfessionalAvailability
        customerDetails={customerDetails}
        requestDetails={requestDetails}
      />
    </>
  );
}
