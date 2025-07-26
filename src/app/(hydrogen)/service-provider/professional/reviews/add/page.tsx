import AddReviewComponent from '@/app/shared/service-provider/details/reviews/add-review';
import { metaObject } from '@/config/site.config';
import { fetchUserTransaction, getRequestDetails } from '@/lib/transaction.helper';
import { Title } from 'rizzui';

export const metadata = {
  ...metaObject(),
};

export default async function ReviewsPage({
  searchParams,
}: {
  searchParams: any;
}) {
  const transaction = await fetchUserTransaction(searchParams.requestId);

  const formattedRequest = getRequestDetails(transaction);
  return (
    <>
      <Title as="h4" className="mb-3.5 pb-5 font-semibold @2xl:mb-5">
        JOB {searchParams.requestId}
      </Title>

      <AddReviewComponent transactionDetails={formattedRequest} />
    </>
  );
}
