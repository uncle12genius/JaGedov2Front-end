import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import AdminRequisitionsComponent from '.';

export const metadata = {
  ...metaObject('Admin Req'),
};

const fetchTransactions = async () => {
  try {
    const transactionDetails = await apiRequest({
      method: 'GET',
      endpoint: `/transactions?nbResultsPerPage=10000&orderBy=createdDate&order=desc&status=assigned,paid,under+review
`,
    });
    return transactionDetails;
  } catch (error) {
    console.error('Failed to fetch transaction details:', error);
    return null;
  }
};

const fetchDrafts = async () => {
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

const drafts = await fetchDrafts();

export default async function AdminRequisitionsPage({
  searchParams,
}: {
  searchParams: any;
}) {
  const transactions = await fetchTransactions();

  let allTransactions = [];

  const customers = await fetchUsers();

  const totalTransactions = transactions.nbResults;
 



  return (
    <AdminRequisitionsComponent
      drafts={drafts}
      customers={customers}
      totalTransactions={totalTransactions}
      transactions={transactions}
    />
  );
}
