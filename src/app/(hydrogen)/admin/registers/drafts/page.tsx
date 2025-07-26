import AdminRequestsListsComponent from '@/app/shared/admin/requisitions/requisition-list';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';

export const metadata = {
  ...metaObject('Admin Req'),
};

const fetchTransactions = async () => {
  try {
    const transactionDetails = await apiRequest({
      method: 'GET',
      endpoint: `/transactions?nbResultsPerPage=10000&orderBy=createdDate&order=desc&status=draft
`,
    });
    return transactionDetails;
  } catch (error) {
    console.error('Failed to fetch transaction details:', error);
    return null;
  }
};

const fetchUsers = async () => {
  try {
    const fundis = await apiRequest({
      method: 'GET',
      endpoint: `/users`,
    });
    return fundis;
  } catch (error) {
    console.error('Failed to fetch transaction details:', error);
    return null;
  }
};

export default async function AdminRequisitionsPage({
  searchParams,
}: {
  searchParams: any;
}) {
  const page = parseInt(searchParams.page) || 1;
  const transactions = await fetchTransactions();

  let allTransactions = [];

  const customers = await fetchUsers();

  const totalTransactions = transactions.nbResults;
  // Format the data if needed

  return (
    <div className="@container">
      <AdminRequestsListsComponent
        totalTransactions={totalTransactions}
        customers={customers}
        transactions={transactions}
      />
    </div>
  );
}
