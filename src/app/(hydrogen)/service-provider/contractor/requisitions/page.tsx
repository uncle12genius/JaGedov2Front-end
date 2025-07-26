// import ServiceProviderRequisitionsTable from '@/app/shared/admin/dashboard/tables/service-provider-requisions';
// import SpRequisitionsTable from '@/app/shared/service-provider/tables/sp-requisitions-table';
import ContractorRequisitionsTable from '@/app/shared/service-provider/tables/sp-requisitions-table/contractor';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import { getServerSession } from 'next-auth';
import toast from 'react-hot-toast';
import { Alert, Text, Button } from 'rizzui';
import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';

export const metadata = {
  ...metaObject(),
};

const fetchUserAssetDetails = async () => {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      // throw new Error('User not authenticated');
      toast.error('User not authenticated');
    }

    const assetId = session?.user?.metadata?.assetId;

    const assetDetails = await apiRequest({
      method: 'GET',
      endpoint: `/assets/${assetId}`,
    });

    return assetDetails;
  } catch (error) {
    // Assert that 'error' is of type 'Error'
    if (error instanceof Error) {
      console.error('Error fetching user details:', error.message);
      // toast.error(error.message);
    } else {
      console.error('Unexpected error:', error);
    }

    return null; // Return null to signify an error occurred
  }
};

export default async function RequisitionsPage() {
  const session = await getServerSession(authOptions);

  const approvalStatus = session?.user.metadata.approvalStatus;

  const asset = await fetchUserAssetDetails();

  // Use optional chaining to safely access metadata
  const bookingRequests = asset?.metadata?.bookingRequests;

  if (approvalStatus === 'pending') {
    return (
      <Alert variant="flat" color="warning">
        <Text className="font-semibold">Unverified</Text>
        <Text>Awaiting verification from admin! Please try again later</Text>
      </Alert>
    );
  }

  const fetchRequestDetails = async () => {
    if (!bookingRequests) {
      console.error('Request transaction ID is missing');
      return null;
    }

    try {
      const assetDetails = await apiRequest({
        method: 'GET',
        endpoint: `/transactions?nbResultsPerPage=1000&status=assigned,assigned+quotation&id=${bookingRequests}`,
      });

      return assetDetails;
    } catch (error) {
      console.error('Error fetching request details:', error);
      // Handle error accordingly
      return null;
    }
  };

  const receivedRequests = await fetchRequestDetails();

  return (
    <>
      {/* <Title as="h4" className="mb-3.5 font-semibold @2xl:mb-5 pb-5">
        Requests
      </Title> */}

      <div className="@container">
        <div className="col-span-full grid">
          <ContractorRequisitionsTable
            requestDetails={receivedRequests}
            className=""
          />
        </div>
      </div>
    </>
  );
}
