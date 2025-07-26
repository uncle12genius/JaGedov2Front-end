import { Button, Tab } from 'rizzui';
import ShopAppProgressBarActive from '.';
import axios, { SHOP_APP_URL } from '@/lib/axios';
import ActiveOrder from './active-job';
import HardwareViewOrder from '@/app/shared/service-provider/view-quotation/hardware';

export default async function SpActiveJobDetailsCard({
  searchParams,
}: {
  searchParams?: any;
}) {
  const fetchOrder = async (id: any) => {
    const res = await axios.get(
      `${SHOP_APP_URL}/orderDetails?orderId=${id}`
    );
    const data = await res.data;
    return data;
  };

  const order = await fetchOrder(searchParams.id || '');
  console.log('order:', order);
  return (
    <>
      {
        order.success ? (
          <>
            <ActiveOrder order={order?.data[0]} searchParams={searchParams} />
            {/* <HardwareViewOrder
              orderDetails={order?.data[0]}
              orderId={order?.data[0].orderId}
            /> */}
          </>
        ) : (
          <>
            <div className="flex items-center justify-center h-40">
              <p className="text-gray-500">No data found</p>
            </div>
          </>
        )
      }
    </>
  );
}
