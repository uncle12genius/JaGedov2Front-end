import PageHeader from '@/app/shared/commons/page-header';

import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import AssignedSpsTable from './assigned-sps-table';
import AssignedContractorsTable from './assigned-contractors';
import AssignedProfessionalsTable from './assigned-professionals';

export const metadata = {
  ...metaObject('Assign Service Providers'),
};

interface PageProps {
  searchParams: any;
}

export default async function AssignedSps({ searchParams }: PageProps) {
  const fetchAssets = async () => {
    try {
      const fundis = await apiRequest({
        method: 'GET',
        endpoint: `/assets?nbResultsPerPage=10000&id=${searchParams.bookingRequests}`,
      });
      return fundis;
    } catch (error) {
      console.error('Failed to fetch service providers details:', error);
      return null;
    }
  };
  const requestId = searchParams.requestId;
  const county = searchParams.county;
  const category = searchParams.category;
  const contractorSubCategory = searchParams.contractorSubCategory;

  const assignedServiceProviders = await fetchAssets();


  const spList =
    assignedServiceProviders?.results.map((item: any, index: number) => {
      return {
        no: index + 1,
        category: item.category || '',
        id: item.id || '',
        organizationName: item.metadata?.organizationName || '',
        userId: item.metadata?.userId || '',
        date: item.metadata?.date || '',
        firstName: item.metadata?.firstName,
        lastName: item.metadata?.lastName,
        phone: item.metadata?.phone,
        email: item.metadata?.email || '',
        subCategory:
          item.metadata?.skill ||
          item.metadata?.profession ||
          item.metadata?.contractor,
        level: item.metadata?.level || '',
        county: item.metadata?.county || '',
        subCounty: item.metadata?.subCounty || '',
      };
    }) || [];

  const contractorList =
    assignedServiceProviders?.results?.map((item: any, index: number) => {
      const matchingCategory = item.metadata?.categoriesTable?.find(
        (categoryItem: { category: any }) =>
          categoryItem.category.toLowerCase() ===
          contractorSubCategory.toLowerCase()
      );

      return {
        no: index + 1,
        category: item.category || '',
        id: item.id || '',
        organizationName: item.metadata?.organizationName || '',
        userId: item.metadata?.userId || '',
        date: item.metadata?.date || '',
        firstName: item.metadata?.firstName,
        lastName: item.metadata?.lastName,
        phone: item.metadata?.phone,
        email: item.metadata?.email || '',
        subCategory: contractorSubCategory,
        level: matchingCategory?.subCategory || '', // Assigns subcategory to level
        county: item.metadata?.county || '',
        subCounty: item.metadata?.subCounty || '',
      };
    }) || [];

  const pageHeader = {
    title: `REQ ${requestId}`,
  };

  return (
    <div className="@container">
      <PageHeader title={pageHeader.title}></PageHeader>

      {category === 'fundi' && <AssignedSpsTable fundis={spList} />}

      {category === 'contractor' && (
        <AssignedContractorsTable contractors={contractorList} />
      )}

      {category === 'professional' && (
        <AssignedProfessionalsTable professionals={spList} />
      )}

      <div className="mt-6"></div>
    </div>
  );
}
