import AddReviewComponent from '@/app/shared/admin/reviews/add-review';
import AddShopAppReviewComponent from '@/app/shared/orders/add-shop-app-review';
import { routes } from '@/config/routes';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import { SHOP_APP_URL } from '@/lib/axios';
import axios from 'axios';
import Link from 'next/link';
import { Button, Title } from 'rizzui';

export const metadata = {
  ...metaObject(),
};

const fetchOrder = async (orderId: any) => {
  const res = await axios.get(
    `${SHOP_APP_URL}/orderDetails?orderId=${orderId}`
  );
  const data = await res.data;
  return data;
};

export default async function AddReview({
  searchParams,
}: {
  searchParams?: any;
}) {
  const order = await fetchOrder(searchParams.id);
  
  return (
    <>
      {
        order && order.success ? (<>
          <Title as="h4" className="mb-3.5 pb-5 font-semibold @2xl:mb-5">
            Order #{order?.data[0]?.orderNumber} Review
          </Title>

          <AddShopAppReviewComponent order={order.data[0]} />
        </>) : (<>Could not fetch order</>)
      }
    </>
  );
}
