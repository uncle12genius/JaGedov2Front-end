import ActiveJobsTable from '@/app/shared/admin/dashboard/jobs/active';

import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';

export const metadata = {
  ...metaObject('Active Jobs'),
};

const fetchTransactions = async () => {
  try {
    const transactionDetails = await apiRequest({
      method: 'GET',
      endpoint: `/transactions?nbResultsPerPage=10000&status=active,pending+approval&orderBy=createdDate&order=desc`,
    });
    return transactionDetails;
  } catch (error) {
    console.error('Failed to fetch transaction details:', error);
    return null;
  }
};

export default async function ActiveJobs() {
  const transactions = await fetchTransactions();

  const formattedData =
    transactions?.results.map((item: any, index: number) => {
      return {
        number: index + 1,
        id: item.id || '',
        date: item.createdDate || '',
        category: item.metadata.category || '',
        subCategory:
          item.metadata?.skill ||
          item.metadata?.profession ||
          item.metadata?.contractor ||
          '',
        requestType: `${item.metadata?.packageType}` || '',
        description: item.metadata?.description || '',
        location: item.metadata?.village || '',
        county: item.metadata?.county || '',
        subCounty: item.metadata?.subCounty || '',
        status:
          item.status.charAt(0).toUpperCase() + item.status.slice(1) || '',
      };
    }) || [];

  return (
    <div className="@container">
      <div className="grid grid-cols-1 ">
        <ActiveJobsTable jobs={formattedData} className="relative" />
      </div>
    </div>
  );
}
