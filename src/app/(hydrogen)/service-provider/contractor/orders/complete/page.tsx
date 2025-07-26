import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import CompleteContractorShopAppOrders from '@/app/shared/service-provider/tables/sp-quotations-table/hardware/contractor/complete-orders';
import CompleteFundiShopAppOrders from '@/app/shared/service-provider/tables/sp-quotations-table/hardware/fundi/complete-orders';
import HardwareOrders from '@/app/shared/service-provider/tables/sp-quotations-table/hardware/hardware';
import CompleteHardwareOrders from '@/app/shared/service-provider/tables/sp-quotations-table/hardware/hardware/complete';
import { metaObject } from '@/config/site.config';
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

  // const login = await loginUser();
  // const token = login.data.sid;
  const orders = await fetchOrders();

  return (
    <>
      <div className="@container">
      <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
          {orders && orders.success ? (
            <CompleteContractorShopAppOrders
              orders={orders.data.reverse()}
              className="relative @4xl:col-span-12  @7xl:col-span-8"
            />
          ) : (
            <p>Could not fetch orders</p>
          )}

        </div>
      </div>
    </>
  );
}
