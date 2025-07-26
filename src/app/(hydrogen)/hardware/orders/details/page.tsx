import { metaObject } from '@/config/site.config';
import { Badge, Title } from 'rizzui';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import axios from 'axios';
import HardwareViewOrder from '@/app/shared/service-provider/view-quotation/hardware';
import AdminViewOrder from '@/app/shared/service-provider/view-quotation/hardware/admin';
import apiRequest from '@/lib/apiService';
import { SHOP_APP_URL } from '@/lib/axios';

export const metadata = {
  ...metaObject(),
};

export default async function HardwareOrderDetailsPage({
  searchParams,
}: {
  searchParams?: any;
}) {
  const session = await getServerSession(authOptions);
  const fetchOrder = async (id: any) => {
    const res = await axios.get(
      `${SHOP_APP_URL}/orderDetails?orderId=${id}`
    );
    const data = await res.data;
    return data;
  };

  const orderDetails = await fetchOrder(searchParams.id);

  return (
    <>
      <HardwareViewOrder
        orderDetails={orderDetails?.data[0]}
        orderId={orderDetails?.data[0].orderId}
      />
    </>
  );
}
