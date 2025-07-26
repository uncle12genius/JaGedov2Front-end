// import ContractorReviewsTable from '@/app/shared/service-provider/tables/reviews-table';
import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import SharedReviewsTable from '@/app/shared/service-provider/tables/reviews-table/fundi';
import ProfessionalReviewsTable from '@/app/shared/service-provider/tables/reviews-table/professional';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import { getServerSession } from 'next-auth';
import { Title } from 'rizzui';

export const metadata = {
  ...metaObject(),
};

const fetchRatingDetails = async () => {
  const session = await getServerSession(authOptions);
  const userId = session?.user.id;
  const assetId = session?.user.metadata.assetId;

  try {
    const transactions = await apiRequest({
      method: 'GET',
      endpoint: `/transactions?nbResultsPerPage=10000&status=reviewed,partially+reviewed&assetId=${assetId}`,
    });
    return transactions;
  } catch (error) {
    console.error('Failed to fetch transaction details:', error);
    return null;
  }
};

export default async function ReviewsPage() {
  const transactionDetails = await fetchRatingDetails();
  return (
    <>
      {/* <Title as="h4" className="mb-3.5 font-semibold @2xl:mb-5 pb-5">
        Reviews
      </Title> */}

      <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
        <ProfessionalReviewsTable
          className="relative @container @4xl:col-span-12  @7xl:col-span-12"
          transactions={transactionDetails}
        />
      </div>
    </>
  );
}
