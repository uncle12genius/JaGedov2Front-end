import AdminVIewReview from '@/app/shared/admin/review/table';
import ViewReviewComponent from '@/app/shared/admin/reviews/view-review';
import Rate from '@/components/ui/rate';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import { Title } from 'rizzui';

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

export default async function ReviewsPage({
  searchParams,
}: {
  searchParams: any;
}) {
  const customerRating = await fetchRating(searchParams.customerRatingId);
  const spRating = await fetchRating(searchParams.spRatingId);
  // The average rating that you have made for all other people. 
  return (
    <>
      <div className="flex justify-between">
        <Title as="h4" className="mb-3.5 pb-5 font-semibold @2xl:mb-5">
          AVERAGE RATING
        </Title>
        <Rate
          size="sm"
          allowHalf={true}
          defaultValue={
            ((spRating?.score ?? 0) / 20 + (customerRating?.score ?? 0) / 20) /
            2
          }
          disabled={true}
          className="mb-3.5 mt-3 pb-5 font-semibold @2xl:mb-5"
        // tooltips={['terrible', 'bad', 'normal', 'good', 'wonderful']}
        />
      </div>

      <AdminVIewReview spRating={spRating} customerRating={customerRating} />
    </>
  );
}
