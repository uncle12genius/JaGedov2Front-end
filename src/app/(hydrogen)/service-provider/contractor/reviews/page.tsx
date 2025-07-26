// import ContractorReviewsTable from '@/app/shared/service-provider/tables/reviews-table';
import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import SharedReviewsTable from '@/app/shared/service-provider/tables/reviews-table/fundi';
import FundiReviewsTable from '@/app/shared/service-provider/tables/reviews-table/fundi';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import { getServerSession } from 'next-auth';
import ContractorReviewsTable from '.';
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
    const userId = session?.user.metadata.assetId;

    try {
      const transactions = await apiRequest({
        method: 'GET',
        endpoint: `/transactions?nbResultsPerPage=10000&status=reviewed&assetId=${userId}`,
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
      <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
        <ContractorReviewsTable
          transactions={transactionsDetails}
          className="relative @container @4xl:col-span-12  @7xl:col-span-12"
        />
      </div>
    </>
  );
}
