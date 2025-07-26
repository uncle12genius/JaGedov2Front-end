// import ServiceProviderRequisitionsTable from '@/app/shared/admin/dashboard/tables/service-provider-requisions';
// import SpRequisitionsTable from '@/app/shared/service-provider/tables/sp-requisitions-table';
import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import ProfessionalRequisitionsTable from '@/app/shared/service-provider/tables/sp-requisitions-table/professional';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import { getServerSession } from 'next-auth';
import toast from 'react-hot-toast';
import { Alert, Text } from 'rizzui';
import Link from 'next/link';
import { routes } from '@/config/routes';

export const metadata = {
  ...metaObject(),
};

const fetchUserAssetDetails = async () => {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      toast.error('User not authenticated');
    }

    const assetId = session?.user?.metadata?.assetId;

    if (!assetId) {
      return (
        <Alert variant="flat" color="warning">
          <Text className="font-semibold">Unverified</Text>
          <Text>
            Verification pending! Please{' '}
            <Link
              className="text-blue-500 underline"
              href={routes.serviceProvider.professional.profile}
            >
              complete your profile
            </Link>{' '}
            to request approval.
          </Text>
        </Alert>
      );
    }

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

  const bookingRequests = asset?.metadata?.bookingRequests;

  if (approvalStatus === 'pending') {
    return (
      <Alert variant="flat" color="warning">
        <Text className="font-semibold">Unverified</Text>
        <Text>Awaiting verification from admin! Please try again later</Text>
      </Alert>
    );
  }
  if (!asset || !asset.metadata) {
    return (
      <Alert variant="flat" color="warning">
        <Text className="font-semibold">Unverified</Text>
        <Text>
          Verification pending! Please{' '}
          <Link
            className="text-blue-500 underline"
            href={routes.serviceProvider.fundi.profile}
          >
            complete your profile
          </Link>{' '}
          to request approval.
        </Text>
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
        endpoint: `/transactions?nbResultsPerPage=10000&status=assigned,assigned+quotation&id=${bookingRequests}`,
      });

      return assetDetails;
    } catch (error) {
      console.error('Error fetching request details:', error);
      return null;
    }
  };

  const receivedRequests = await fetchRequestDetails();
  return (
    <>
      <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-1 3xl:gap-8">
        <ProfessionalRequisitionsTable
          requestDetails={receivedRequests}
          className="relative @container @4xl:col-span-12  @7xl:col-span-8"
        />
      </div>
    </>
  );
}
