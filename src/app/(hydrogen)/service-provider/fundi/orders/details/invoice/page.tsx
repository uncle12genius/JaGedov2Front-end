import { metaObject } from '@/config/site.config';
import { Badge, Title } from 'rizzui';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import axios from 'axios';
import apiRequest from '@/lib/apiService';
import { SHOP_APP_URL } from '@/lib/axios';
import ShopAppInvoiceDetailsPage from '@/app/shared/hardware/invoice/page';

export const metadata = {
  ...metaObject(),
};

export default async function ShopAppInvoicePage({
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
      <ShopAppInvoiceDetailsPage order={orderDetails} />
    </>
  );
}
