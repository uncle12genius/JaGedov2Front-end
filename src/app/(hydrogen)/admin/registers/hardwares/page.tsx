import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import AllHardwaresTable from '.';


export const metadata = {
  ...metaObject('Hardwares Registers'),
};

const fetchUsers = async () => {
  try {
    const fundis = await apiRequest({
      method: 'GET',
      endpoint: `/users?nbResultsPerPage=10000`,
    });
    return fundis;
  } catch (error) {
    console.error('Failed to fetch transaction details:', error);
    return null;
  }
};

interface PageProps {
  searchParams: any;
}

export default async function FundisPage({ searchParams }: PageProps) {
  const requestId = searchParams.id;
  const hardwareAccounts = await fetchUsers();
  
  return (
    <div className="@container">
      <AllHardwaresTable pros={hardwareAccounts} />
    </div>
  );
}
