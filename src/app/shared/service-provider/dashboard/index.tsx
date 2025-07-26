import SpNavCards from './sp-nav-cards';
import JobSlider from './job-slider';
// import ReviewSlider from './review-slider';
// import CustomMessagesList from '@/app/shared/custom-messages-list';
// import RequisitionAlerts from './requisition-alerts';
import Notifications from './notifications';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import { Alert, Text } from 'rizzui';
import Link from 'next/link';
import { routes } from '@/config/routes';
import apiRequest from '@/lib/apiService';
import Japageologo from '@public/Japageologo.png';
import WelcomeBanner from '@/components/banners/welcome';
import Image from 'next/image';
import OrdersView from '../../admin/dashboard/ordersview';

export default async function ServiceProviderDashboard({
  assetDetails,
}: {
  assetDetails: any;
}) {

  const session = await getServerSession(authOptions);
  const userRole = session?.user?.metadata?.role;
  const userId = session?.user.id;

  const userName =
    userRole !== 'contractor'
      ? session?.user.firstname
      : session?.user.metadata.organizationName;

  const createProfileRoute =
    userRole === 'fundi'
      ? routes.serviceProvider.fundi.profile
      : userRole === 'contractor'
        ? routes.serviceProvider.contractor.profile
        : userRole === 'professional'
          ? routes.serviceProvider.professional.profile
          : userRole === 'customer'
            ? routes.customers.createCustomerProfile
            : routes.accessDenied;

  const fetchUserDetails = async () => {
    try {
      const userDetails = await apiRequest({
        method: 'GET',
        endpoint: `/users/${userId}`,
      });
      return userDetails;
    } catch (error) {
      console.error('Failed to fetch transaction details:', error);
      return null;
    }
  };

  const user = await fetchUserDetails();

  const profileCreated = user?.metadata?.profileCreated;

  // Fallback UI if the profile is not created
  if (!profileCreated) {
    return (
      <div className="mx-auto max-w-md">
        <Alert color="warning" rounded="xl">
          <Text className="font-semibold">Profile Not Approved</Text>
          <Text>
            It seems like your profile is not yet created. Please{' '}
            <Link className="text-blue-500 underline" href={createProfileRoute}>
              complete your profile
            </Link>{' '}
            to access full dashboard features.
          </Text>
        </Alert>
      </div>
    );
  }

  return (
    <>
      {profileCreated && (
        <div className="@container">
          <WelcomeBanner
            title={
              <>
                {userRole.toUpperCase()} DASHBOARD
                {/* <HandWaveIcon className="inline-flex h-8 w-8" /> */}
              </>
            }
            description={`Hello ${userName}! Discover all the amazing features JaGedo offers..`}
            media={
              <div className="absolute -bottom-8 end-4 flex hidden h-full w-[300px] items-center justify-center @2xl:block lg:w-[320px] 2xl:-bottom-7 2xl:w-[330px]">
                <div className="relative">
                  <Image
                    src={Japageologo}
                    alt="Welcome shop image form freepik"
                    className="dark:brightness-95 dark:drop-shadow-md"
                  />
                </div>
              </div>
            }
            contentClassName="@2xl:max-w-[calc(100%-340px)]"
            className="border border-muted bg-gray-0 pb-4 @4xl:col-span-2 @7xl:col-span-8 dark:bg-gray-100/30 lg:pb-4"
          />
          <div className="py-2 @4xl:grid-cols-4 @7xl:grid-cols-2 @3xl:gap-6">
            <SpNavCards className="py-5 @2xl:grid-cols-3 @3xl:gap-6 @4xl:col-span-2 @4xl:grid-cols-4" />
            <JobSlider className='my-4' />
            <OrdersView />
            {/* <RequisitionAlerts /> */}
            <Notifications className='mt-4' />
          </div>
        </div>
      )}
    </>
  );
}
