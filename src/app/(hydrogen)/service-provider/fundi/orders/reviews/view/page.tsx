import AdminVIewReview from '@/app/shared/admin/review/table';
import ViewReviewComponent from '@/app/shared/admin/reviews/view-review';
import ShopAppAdminViewReview from '@/app/shared/orders/reviews/table';
import Rate from '@/components/ui/rate';
import { routes } from '@/config/routes';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import { SHOP_APP_URL } from '@/lib/axios';
import axios from 'axios';
import { Button, Title } from 'rizzui';

export const metadata = {
  ...metaObject(),
};

const fetchRating = async (ratingId: any) => {
  try {
    const ratings = await apiRequest({
      method: 'GET',
      endpoint: `/ratings/${ratingId}`,
    });
    return ratings;
  } catch (error) {
    console.error('Failed to fetch transaction details:', error);
    return null;
  }
};

const fetchOrder = async (orderId: any) => {
  const res = await axios.get(
    `${SHOP_APP_URL}/orderDetails?orderId=${orderId}`
  );
  const data = await res.data;
  return data;
};

export default async function ReviewsPage({
  searchParams,
}: {
  searchParams: any;
}) {
  const customerRating = await fetchRating(searchParams.customerRatingId);
  const spRating = await fetchRating(searchParams.spRatingId);
  const order = await fetchOrder(searchParams.id);

  let customerTotal = 0;
  let spTotal = 0;
  if (order && order.success) {
    console.log(order.data[0]);
    customerTotal = order.data[0].metadata.customerReview?.answers.reduce((acc: any, review: any) => {
      return acc + review.value || 0;
    }, 0);
    spTotal = order.data[0].metadata.serviceProviderReview?.answers.reduce((acc: any, review: any) => {
      return acc + review.value || 0;
    }, 0);
  }
  const total = (customerTotal ?? 0 + spTotal ?? 0) / 10;
  return (
    <>
      {
        order && order.success ? (
          <>
            <>
              <div className="flex justify-between">
                <Title as="h4" className="mb-3.5 pb-5 font-semibold @2xl:mb-5">
                  AVERAGE RATING
                </Title>
                <Rate
                  size="sm"
                  allowHalf={true}
                  defaultValue={total}
                  disabled={true}
                  className="mb-3.5 mt-3 pb-5 font-semibold @2xl:mb-5"
                // tooltips={['terrible', 'bad', 'normal', 'good', 'wonderful']}
                />
              </div>

              <ShopAppAdminViewReview spRating={spRating} customerRating={customerRating} order={order.data[0]} />
            </>
          </>
        ) : (<>Could not fetch order</>)
      }
    </>
  );
}
