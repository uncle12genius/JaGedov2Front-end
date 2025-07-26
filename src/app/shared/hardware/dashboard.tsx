// import SpNavCards from './sp-nav-cards';
// import JobSlider from './job-slider';

// import Notifications from './notifications';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import { Alert, Text } from 'rizzui';
import Link from 'next/link';
import { routes } from '@/config/routes';
import apiRequest from '@/lib/apiService';
import Notifications from '../service-provider/dashboard/notifications';
import SpNavCards from '../service-provider/dashboard/sp-nav-cards';
import JobSlider from '../service-provider/dashboard/job-slider';
import OrdersSlider from '../service-provider/dashboard/orders-slider';
import axios, { SHOP_APP_URL } from '@/lib/axios';
import AdminOrdersSlider from '../service-provider/dashboard/admin-orders-slider';

export default async function HardwareDashboard(){
  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        `${SHOP_APP_URL}/orderDetails`
      );
      const data = await res.data;
      return data;
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      return null;
    }
  };

  // const login = await loginUser();
  // const token = login.data.sid;
  const orders = await fetchOrders();
  const session = await getServerSession(authOptions);
  const userRole = session?.user?.metadata?.role;
  const userId = session?.user.id;

  const createProfileRoute =
    userRole === 'hardware'
      ? routes.hardwares.profile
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
          <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-2 3xl:gap-8">
            <SpNavCards className="py-5 @2xl:grid-cols-3 @3xl:gap-6 @4xl:col-span-2 @4xl:grid-cols-4" />
            {
              orders && orders.success ? (
                <AdminOrdersSlider />
                // <OrdersSlider orders={orders.data} />
              ) : (
                <OrdersSlider orders={[]} />
                // <p>Could not fetch orders. Refresh to try again.</p>
              )
            }
            {/* <RequisitionAlerts /> */}
            <Notifications />
          </div>
        </div>
      )}
    </>
  );
}
