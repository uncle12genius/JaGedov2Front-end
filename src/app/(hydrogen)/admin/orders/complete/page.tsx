import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import CompleteAdminOrders from '@/app/shared/service-provider/tables/sp-quotations-table/hardware/admin/index-complete';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import { BASE_URL, SHOP_APP_URL } from '@/lib/axios';
import axios from 'axios';
import { getServerSession } from 'next-auth';
import { Title } from 'rizzui';

export const metadata = {
  ...metaObject(),
};

export default async function Orders() {
  const session = await getServerSession(authOptions);


  const fetchOrders = async () => {
    try {
      const res = await axios.get(
        `${SHOP_APP_URL}/orderDetails`
      );
      const data = await res.data;
      return data;
    } catch (error) {
      console.error('Error fetching orders:', error);
      return null;
    }
  };

  const fetchHardwareAssets = async (
    county: string,
    serviceProvider: string,
    subCategory: string
  ) => {
    try {
      const customAttributes: any = {
        // county: county,
      };

      const hardwareShopApps = await apiRequest({
        method: 'POST',
        endpoint: `/search`,
        data: {
          query: serviceProvider,
          customAttributes: customAttributes,
          nbResultsPerPage: 10000,
        },
      });

      return hardwareShopApps.results;
    } catch (error) {
      console.error('Error fetching contractor assets:', error);
      return null;
    }
  };

  const hardwareAssets = await fetchHardwareAssets('', 'Hardware', 'hardware');

  // const token = login.data.sid;
  const orders = await fetchOrders();

  return (
    <>
      <div className="@container">
        <div className="grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
          {/* <CompleteAdminOrders
            orders={orders.data.reverse()}
            className="relative @4xl:col-span-12  @7xl:col-span-8"
          /> */}
          {
            orders && orders.success ? (
              <CompleteAdminOrders
                orders={orders.data.reverse()}
                className="relative @4xl:col-span-12  @7xl:col-span-8"
              />
            ) : (
              <>
                <Title title="Orders" />
                <div className="flex items-center justify-center h-96">
                  <p className="text-gray-500 text-2xl font-semibold">
                    No orders found
                  </p>
                </div>
              </>
            )
          }
        </div>
      </div>
    </>
  );
}
