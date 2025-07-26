import QuotedRequisitionsTable from '@/app/shared/admin/dashboard/tables/quoted-requisitions';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';

export const metadata = {
  ...metaObject('Admin Quotations'),
};

const fetchTransactions = async () => {
  try {
    const transactionDetails = await apiRequest({
      method: 'GET',
      endpoint: `/transactions?status=assigned,assigned+quotation&nbResultsPerPage=10000&orderBy=createdDate&order=desc
`,
    });
    return transactionDetails;
  } catch (error) {
    console.error('Failed to fetch transaction details:', error);
    return null;
  }
};

export default async function AdminRequisitionsPage() {
  const transactions = await fetchTransactions();

  return (
    <div className="@container">
      <div className="grid grid-cols-1">
        <QuotedRequisitionsTable transactions={transactions} className="" />
      </div>
    </div>
  );
}
