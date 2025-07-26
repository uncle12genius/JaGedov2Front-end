// import ContractorReviewsTable from '@/app/shared/service-provider/tables/reviews-table';
import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import CustomerReviewsTable from '@/app/shared/service-provider/tables/reviews-table/customer';
import SharedReviewsTable from '@/app/shared/service-provider/tables/reviews-table/fundi';
import FundiReviewsTable from '@/app/shared/service-provider/tables/reviews-table/fundi';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import { getServerSession } from 'next-auth';
import { Title } from 'rizzui';
// import { Title } from 'rizzui';

export const metadata = {
  ...metaObject(),
};

export default async function ReviewsPage({
  searchParams,
}: {
  searchParams: any;
}) {
  const fetchRatingDetails = async () => {
    const session = await getServerSession(authOptions);
    const userId = session?.user.id;

    try {
      const transactions = await apiRequest({
        method: 'GET',
        endpoint: `/transactions?nbResultsPerPage=10000&status=reviewed&takerId=${userId}`,
      });
      return transactions;
    } catch (error) {
      console.error('Failed to fetch transaction details:', error);
      return null;
    }
  };

  const transactionsDetails = await fetchRatingDetails();

  return (
    <>
      {/* <Title as="h4" className="mb-3.5 font-semibold @2xl:mb-5 pb-5">
        Reviews
      </Title> */}

      <div className="@container">
        <CustomerReviewsTable
          transactions={transactionsDetails}
          className="relative @container  @4xl:col-span-2 @7xl:col-span-12"
        />
      </div>
    </>
  );
}
